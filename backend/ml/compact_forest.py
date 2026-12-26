import os
import joblib
import numpy as np


class StreamingForest:
    def __init__(self, model_dir):
        self.model_dir = model_dir
        self.classes_ = np.array([0, 1])

        if not os.path.isdir(model_dir):
            raise FileNotFoundError(f"Compact model directory missing: {model_dir}")

        self.tree_files = sorted(
            name for name in os.listdir(model_dir)
            if name.startswith("tree_") and name.endswith(".joblib")
        )

        if not self.tree_files:
            raise FileNotFoundError(f"No tree files found in {model_dir}")

        self._last_x = None
        self._last_prob = None

        print(
            f"StreamingForest ready: {len(self.tree_files)} trees "
            f"from {os.path.basename(model_dir)}",
            flush=True
        )

    def predict_proba(self, X):
        X = np.asarray(X, dtype=np.float64)

        if self._last_x is not None and np.array_equal(X, self._last_x):
            return self._last_prob.copy()

        total = np.zeros((len(X), 2), dtype=np.float64)

        for filename in self.tree_files:
            path = os.path.join(self.model_dir, filename)
            tree = joblib.load(path)
            probabilities = tree.predict_proba(X)

            if probabilities.shape != total.shape:
                raise ValueError(
                    f"Unexpected probability shape in {filename}: "
                    f"{probabilities.shape}"
                )

            total += probabilities
            del tree, probabilities

        total /= len(self.tree_files)

        self._last_x = X.copy()
        self._last_prob = total.copy()

        return total

    def predict(self, X):
        return self.classes_[np.argmax(self.predict_proba(X), axis=1)]
