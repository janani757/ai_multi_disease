
import os
import joblib
import numpy as np

class StreamingForest:
    def __init__(self, model_dir):
        self.model_dir = model_dir
        self.classes_ = np.array([0, 1])
        self._last_x = None
        self._last_prob = None

    def predict_proba(self, X):
        X = np.asarray(X, dtype=np.float64)

        if self._last_x is not None and np.array_equal(X, self._last_x):
            return self._last_prob.copy()

        total = np.zeros((len(X), 2), dtype=np.float64)

        for i in range(300):
            path = os.path.join(
                self.model_dir, f"tree_{i:03d}.joblib"
            )
            tree = joblib.load(path)
            total += tree.predict_proba(X)
            del tree

        total /= 300
        self._last_x = X.copy()
        self._last_prob = total.copy()
        return total

    def predict(self, X):
        return self.classes_[np.argmax(self.predict_proba(X), axis=1)]
