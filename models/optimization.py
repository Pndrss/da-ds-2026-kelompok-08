"""Gradient Descent, Armijo Backtracking Line Search, and Subgradient Optimization.

Implements the exact mathematical formulations from the reference lecture slides:
1. Gradient Descent with fixed step size & stopping criterion ||grad f(x_t)|| <= eps
2. Armijo Backtracking Line Search (Pencarian Mundur):
   - Choose alpha in (0, 0.5), beta in (0, 1), start gamma = 1
   - While f(x - gamma * grad) > f(x) - alpha * gamma * ||grad||^2: gamma *= beta
3. Optimization of Squared Loss (L2 regression) & Log-Loss (negative log-likelihood)
4. Convex Subgradient Optimization (L1 / MAE regression) with diminishing step size
   gamma_t = a / (b + t) and best-value tracking f_best(t) = min_{t' <= t} f(x_{t'}).
"""
from typing import Dict, Any, Optional, Callable, Tuple
import numpy as np


def armijo_backtracking_line_search(
    objective_fn: Callable[[np.ndarray], float],
    params: np.ndarray,
    grad: np.ndarray,
    alpha: float = 0.2,
    beta: float = 0.5,
    init_step: float = 1.0,
    min_step: float = 1e-10,
) -> Tuple[float, int]:
    """Armijo Backtracking Line Search (Pencarian Mundur).

    Parameters
    ----------
    objective_fn : callable receiving full parameter vector and returning scalar loss
    params : current parameter vector x_t
    grad : gradient vector nabla f(x_t)
    alpha : Armijo sufficient decrease factor in (0, 0.5)
    beta : step shrink factor in (0, 1)
    init_step : initial step size gamma = 1.0
    """
    grad_sq = float(np.dot(grad, grad))
    if grad_sq <= 1e-16:
        return 0.0, 0

    f_curr = float(objective_fn(params))
    gamma = float(init_step)
    bt_steps = 0

    while gamma > min_step:
        candidate = params - gamma * grad
        f_next = float(objective_fn(candidate))
        if f_next <= f_curr - alpha * gamma * grad_sq:
            return gamma, bt_steps
        gamma *= beta
        bt_steps += 1

    return gamma, bt_steps


def optimize_squared_loss_gd(
    X: np.ndarray,
    y: np.ndarray,
    l2_reg: float = 0.01,
    alpha: float = 0.2,
    beta: float = 0.5,
    tol: float = 1e-6,
    max_iter: int = 400,
) -> Dict[str, Any]:
    """Minimize Ridge-regularized Squared Loss via Gradient Descent + Armijo Backtracking:
    f(w, b) = (1 / 2n) * sum((X @ w + b - y)^2) + (l2_reg / 2) * ||w||^2
    """
    X_arr = np.asarray(X, dtype=float)
    if X_arr.ndim == 1:
        X_arr = X_arr.reshape(-1, 1)
    y_arr = np.asarray(y, dtype=float)
    n, d = X_arr.shape

    params = np.zeros(d + 1, dtype=float)  # [w..., b]

    def loss_fn(p: np.ndarray) -> float:
        w, b = p[:-1], p[-1]
        resid = X_arr @ w + b - y_arr
        return float(0.5 * np.mean(resid ** 2) + 0.5 * l2_reg * np.dot(w, w))

    def grad_fn(p: np.ndarray) -> np.ndarray:
        w, b = p[:-1], p[-1]
        resid = X_arr @ w + b - y_arr
        grad_w = (X_arr.T @ resid) / n + l2_reg * w
        grad_b = float(np.mean(resid))
        return np.append(grad_w, grad_b)

    loss_history = []
    grad_norms = []
    step_history = []
    total_backtracks = 0
    converged = False

    for t in range(max_iter):
        curr_loss = loss_fn(params)
        grad = grad_fn(params)
        gnorm = float(np.linalg.norm(grad))
        loss_history.append(round(curr_loss, 6))
        grad_norms.append(round(gnorm, 6))

        if gnorm <= tol:
            converged = True
            break

        gamma, bt = armijo_backtracking_line_search(loss_fn, params, grad, alpha=alpha, beta=beta)
        total_backtracks += bt
        step_history.append(round(gamma, 6))
        params = params - gamma * grad

    return {
        "method": "Gradient Descent + Armijo Backtracking (Squared Loss)",
        "weights": params[:-1],
        "intercept": float(params[-1]),
        "final_loss": round(loss_fn(params), 6),
        "final_grad_norm": round(float(np.linalg.norm(grad_fn(params))), 6),
        "iterations": len(loss_history),
        "converged": converged,
        "total_backtracks": total_backtracks,
        "loss_history": loss_history,
        "grad_norm_history": grad_norms,
        "step_size_history": step_history,
    }


def _sigmoid(z: np.ndarray) -> np.ndarray:
    z_clipped = np.clip(z, -35.0, 35.0)
    return 1.0 / (1.0 + np.exp(-z_clipped))


def optimize_log_loss_gd(
    X: np.ndarray,
    y_binary: np.ndarray,
    l2_reg: float = 0.25,
    sample_weights: Optional[np.ndarray] = None,
    alpha: float = 0.2,
    beta: float = 0.5,
    tol: float = 1e-5,
    max_iter: int = 400,
) -> Dict[str, Any]:
    """Minimize regularized Log-Loss (Negative Log-Likelihood) via Gradient Descent + Armijo Backtracking:
    L(w, b) = -mean(w_i * [y_i log(p_i) + (1 - y_i) log(1 - p_i)]) + (l2_reg / 2) * ||w||^2
    """
    X_arr = np.asarray(X, dtype=float)
    if X_arr.ndim == 1:
        X_arr = X_arr.reshape(-1, 1)
    y_arr = np.asarray(y_binary, dtype=float)
    n, d = X_arr.shape

    if sample_weights is None:
        sw = np.ones(n, dtype=float) / n
    else:
        sw = np.asarray(sample_weights, dtype=float)
        sw = sw / np.sum(sw)

    params = np.zeros(d + 1, dtype=float)

    def loss_fn(p: np.ndarray) -> float:
        w, b = p[:-1], p[-1]
        probs = np.clip(_sigmoid(X_arr @ w + b), 1e-12, 1.0 - 1e-12)
        nll = -np.sum(sw * (y_arr * np.log(probs) + (1.0 - y_arr) * np.log(1.0 - probs)))
        return float(nll + 0.5 * l2_reg * np.dot(w, w))

    def grad_fn(p: np.ndarray) -> np.ndarray:
        w, b = p[:-1], p[-1]
        probs = _sigmoid(X_arr @ w + b)
        diff = sw * (probs - y_arr)
        grad_w = X_arr.T @ diff + l2_reg * w
        grad_b = float(np.sum(diff))
        return np.append(grad_w, grad_b)

    loss_history = []
    grad_norms = []
    step_history = []
    total_backtracks = 0
    converged = False

    for t in range(max_iter):
        curr_loss = loss_fn(params)
        grad = grad_fn(params)
        gnorm = float(np.linalg.norm(grad))
        loss_history.append(round(curr_loss, 6))
        grad_norms.append(round(gnorm, 6))

        if gnorm <= tol:
            converged = True
            break

        gamma, bt = armijo_backtracking_line_search(loss_fn, params, grad, alpha=alpha, beta=beta)
        total_backtracks += bt
        step_history.append(round(gamma, 6))
        params = params - gamma * grad

    return {
        "method": "Gradient Descent + Armijo Backtracking (Log-Loss NLL)",
        "weights": params[:-1],
        "intercept": float(params[-1]),
        "final_loss": round(loss_fn(params), 6),
        "final_grad_norm": round(float(np.linalg.norm(grad_fn(params))), 6),
        "iterations": len(loss_history),
        "converged": converged,
        "total_backtracks": total_backtracks,
        "loss_history": loss_history,
        "grad_norm_history": grad_norms,
        "step_size_history": step_history,
    }


def optimize_l1_loss_subgradient(
    X: np.ndarray,
    y: np.ndarray,
    l1_reg: float = 0.0,
    step_a: Optional[float] = None,
    step_b: float = 0.0,
    max_iter: int = 400,
) -> Dict[str, Any]:
    """Minimize non-differentiable convex L1/MAE objective via Subgradient Descent
    with diminishing step size gamma_t = a / sqrt(t) (or a / (b + t) when step_b > 0),
    tracking f_best(t) = min_{t' <= t} f(x_{t'}).
    """
    X_arr = np.asarray(X, dtype=float)
    if X_arr.ndim == 1:
        X_arr = X_arr.reshape(-1, 1)
    y_arr = np.asarray(y, dtype=float)
    n, d = X_arr.shape

    params = np.zeros(d + 1, dtype=float)
    params[-1] = float(np.median(y_arr))
    best_params = params.copy()

    if step_a is None:
        step_a = max(0.5, float(np.std(y_arr)) * 0.5)

    def loss_fn(p: np.ndarray) -> float:
        w, b = p[:-1], p[-1]
        resid = X_arr @ w + b - y_arr
        return float(np.mean(np.abs(resid)) + l1_reg * np.sum(np.abs(w)))

    best_loss = loss_fn(params)
    loss_history = []
    best_loss_history = []

    for t in range(1, max_iter + 1):
        w, b = params[:-1], params[-1]
        resid = X_arr @ w + b - y_arr
        # Subgradient of |u|: sign(u) in {-1, 0, +1}
        sub_sign = np.sign(resid)
        sub_w = (X_arr.T @ sub_sign) / n + l1_reg * np.sign(w)
        sub_b = float(np.mean(sub_sign))
        subgrad = np.append(sub_w, sub_b)

        curr_loss = loss_fn(params)
        if curr_loss < best_loss:
            best_loss = curr_loss
            best_params = params.copy()

        loss_history.append(round(curr_loss, 6))
        best_loss_history.append(round(best_loss, 6))

        gamma_t = step_a / (step_b + t) if step_b > 0 else step_a / np.sqrt(float(t))
        params = params - gamma_t * subgrad

    return {
        "method": "Subgradient Descent (L1/MAE Convex, Diminishing Step a/sqrt(t))",
        "weights": best_params[:-1],
        "intercept": float(best_params[-1]),
        "final_loss": round(best_loss, 6),
        "iterations": max_iter,
        "loss_history": loss_history,
        "best_loss_history": best_loss_history,
    }