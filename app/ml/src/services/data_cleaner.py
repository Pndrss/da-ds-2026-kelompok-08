"""Dataset cleaning and preprocessing service."""
from typing import Dict, Any, List, Optional
import numpy as np
import pandas as pd


class DataCleaner:
    """Service for interactive and automated data cleaning with pandas."""

    def __init__(self, dataframe: pd.DataFrame):
        self.df = dataframe.copy()
        self.original_df = dataframe.copy()
        self.log: List[str] = []

    def get_info(self) -> Dict[str, Any]:
        """Return dataset structure and data quality summary."""
        return {
            "shape": {"rows": self.df.shape[0], "columns": self.df.shape[1]},
            "columns": list(self.df.columns),
            "dtypes": {col: str(dtype) for col, dtype in self.df.dtypes.items()},
            "missing_values": self.df.isnull().sum().to_dict(),
            "missing_percentage": (self.df.isnull().sum() / max(len(self.df), 1) * 100).round(2).to_dict(),
            "duplicates": int(self.df.duplicated().sum()),
            "memory_usage": f"{self.df.memory_usage(deep=True).sum() / 1024:.2f} KB",
        }

    def remove_duplicates(self) -> Dict[str, Any]:
        """Remove duplicate rows."""
        before = len(self.df)
        self.df = self.df.drop_duplicates()
        removed = before - len(self.df)
        self.log.append(f"Removed {removed} duplicate rows")
        return {"removed": removed, "remaining": len(self.df)}

    def handle_missing_values(
        self,
        strategy: str = "drop",
        columns: Optional[List[str]] = None,
        fill_value: Any = None
    ) -> Dict[str, Any]:
        """Handle missing values with strategy: drop, mean, median, mode, or constant fill."""
        if columns is None:
            columns = self.df.columns.tolist()

        before_missing = int(self.df[columns].isnull().sum().sum())

        if strategy == "drop":
            self.df = self.df.dropna(subset=columns)
        elif strategy == "mean":
            numeric_cols = self.df[columns].select_dtypes(include=[np.number]).columns
            self.df[numeric_cols] = self.df[numeric_cols].fillna(self.df[numeric_cols].mean())
        elif strategy == "median":
            numeric_cols = self.df[columns].select_dtypes(include=[np.number]).columns
            self.df[numeric_cols] = self.df[numeric_cols].fillna(self.df[numeric_cols].median())
        elif strategy == "mode":
            for col in columns:
                if not self.df[col].mode().empty:
                    self.df[col] = self.df[col].fillna(self.df[col].mode()[0])
        elif strategy == "fill" and fill_value is not None:
            self.df[columns] = self.df[columns].fillna(fill_value)

        after_missing = int(self.df[columns].isnull().sum().sum())
        self.log.append(f"Handled missing values with strategy '{strategy}' on {columns}")

        return {
            "before_missing": before_missing,
            "after_missing": after_missing,
            "resolved": before_missing - after_missing,
        }

    def remove_columns(self, columns: List[str]) -> Dict[str, Any]:
        """Drop selected columns."""
        existing = [col for col in columns if col in self.df.columns]
        self.df = self.df.drop(columns=existing)
        self.log.append(f"Removed columns: {existing}")
        return {"removed_columns": existing, "remaining_columns": list(self.df.columns)}

    def rename_columns(self, mapping: Dict[str, str]) -> Dict[str, Any]:
        """Rename columns according to mapping dict."""
        self.df = self.df.rename(columns=mapping)
        self.log.append(f"Renamed columns: {mapping}")
        return {"columns": list(self.df.columns)}

    def change_dtype(self, column: str, dtype: str) -> Dict[str, Any]:
        """Cast column to specified dtype."""
        try:
            if dtype == "datetime":
                self.df[column] = pd.to_datetime(self.df[column], errors="coerce")
            elif dtype == "numeric":
                self.df[column] = pd.to_numeric(self.df[column], errors="coerce")
            else:
                self.df[column] = self.df[column].astype(dtype)
            self.log.append(f"Changed {column} dtype to {dtype}")
            return {"column": column, "new_dtype": str(self.df[column].dtype)}
        except Exception as e:
            return {"error": str(e)}

    def get_statistics(self) -> Dict[str, Any]:
        """Calculate descriptive statistical summary."""
        stats = self.df.describe(include="all").fillna("").to_dict()
        return stats

    def get_preview(self, n: int = 10) -> Dict[str, Any]:
        """Return head preview of current cleaned dataframe."""
        return {
            "columns": list(self.df.columns),
            "data": self.df.head(n).fillna("").to_dict(orient="records"),
            "total_rows": len(self.df),
        }

    def get_cleaned_dataframe(self) -> pd.DataFrame:
        """Get dataframe."""
        return self.df

    def get_log(self) -> List[str]:
        """Get audit log of operations."""
        return self.log