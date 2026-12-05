
"""Add nullable user_id to patients

Revision ID: f15f1ccf0345
Revises:
Create Date: 2026-12-05 22:02:37.591263
"""

from alembic import op
import sqlalchemy as sa

revision = 'f15f1ccf0345'
down_revision = None
branch_labels = None
depends_on = None


def upgrade():
    op.add_column(
        'patients',
        sa.Column('user_id', sa.Integer(), nullable=True)
    )

    op.create_foreign_key(
        'fk_patients_user_id_users',
        'patients',
        'users',
        ['user_id'],
        ['id']
    )

    op.create_unique_constraint(
        'uq_patients_user_id',
        'patients',
        ['user_id']
    )


def downgrade():
    op.drop_constraint(
        'uq_patients_user_id',
        'patients',
        type_='unique'
    )

    op.drop_constraint(
        'fk_patients_user_id_users',
        'patients',
        type_='foreignkey'
    )

    op.drop_column('patients', 'user_id')
