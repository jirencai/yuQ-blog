---
title: 论文的思考
date: 2026-11-26
summary: 电力系统潮流优化，优化算法
tags:
  - 潮流优化
  - 电力系统
  - 优化算法
coverImage: 
coverAlt: Notebook, coffee cup, and publishing notes
---

This article proposed a new situation based on the traditional CCRTD Model.

First, the adjustable affine CCRTD model is formulated as followed.

$$\text{(P1)}\quad \min\ obj=\sum_{t}\left(\mathbb{E}\left(\tilde{P}_{t}^{T}A\tilde{P}_{t}\right)+b^{T}\tilde{P}_{t}+\mathbf{1}^{T}c\right)\tag{1}$$

$$\text{s.t.}\quad \mathbf{1}^{T}P_{t}+\mathbf{1}^{T}R_{t}-\mathbf{1}^{T}D_{t}=0,\quad \forall t\tag{2}$$

$$\tilde{P}_{t}=P_{t}-\alpha\cdot\mathbf{1}^{T}\Delta\tilde{R}_{t},\quad \forall t\tag{3}$$

$$\mathbf{1}^{T}\alpha=1,\quad 0\leq\alpha\leq 1\tag{4}$$

$$P^{\min}\leq P_{t}\leq P^{\max},\quad \forall t\tag{5}$$

$$-RD\cdot\Delta t\leq P_{t}-P_{t-1}\leq RU\cdot\Delta t,\quad \forall t\tag{6}$$

$$0\leq ru_{t,i}\leq\min\left\{P_{i}^{\max}-P_{t,i},\ RU_{i}\cdot\Delta t\right\},\quad \forall t,\forall i\tag{7}$$

$$0\leq rd_{t,i}\leq\min\left\{P_{t,i}-P_{i}^{\min},\ RD_{i}\cdot\Delta t\right\},\quad \forall t,\forall i\tag{8}$$

$$\mathbb{P}\left(-\alpha_{i}\cdot\mathbf{1}^{T}\Delta\tilde{R}_{t}\leq ru_{t,i}\right)\geq 1-\beta,\quad \forall t,\forall i\tag{9}$$

$$\mathbb{P}\left(\alpha_{i}\cdot\mathbf{1}^{T}\Delta\tilde{R}_{t}\leq rd_{t,i}\right)\geq 1-\beta,\quad \forall t,\forall i\tag{10}$$

$$\mathbb{P}\left(s_{L-G}^{T}\tilde{P}_{t}+s_{L-R}^{T}\tilde{R}_{t}-s_{L-D}^{T}D_{t}\leq C_{L}\right)\geq 1-\beta,\quad \forall t,\forall L\tag{11}$$

$$\mathbb{P}\left(-C_{L}\leq s_{L-G}^{T}\tilde{P}_{t}+s_{L-R}^{T}\tilde{R}_{t}-s_{L-D}^{T}D_{t}\right)\geq 1-\beta,\quad \forall t,\forall L\tag{12}$$

However, (1) and (9)-(12) contain random RES power forecast errors $\Delta\tilde{R}_{t}$. To Capture their non-Gaussian distribution, the author model $\Delta\tilde{R}_{t}$ using a Gaussian mixture model (GMM), as in (13). Based on the resulting mean and variance, the expectation in the object function (1) is analytically reformulated as a deterministic convex quadratic function (14).

$$F\left(x\mid\Delta\tilde{R}_{t}\right)=\sum_{m=1}^{M}\omega_{t,m}\,\Phi\left(x\mid\mu_{t,m},\Sigma_{t,m}\right)\tag{13}$$

$$\min\sum_{t}\left(E_{t}^{T}AE_{t}+b^{T}E_{t}+\mathbf{1}^{T}c+D\left[\mathbf{1}^{T}\Delta\tilde{R}_{t}\right]\cdot\alpha^{T}A\alpha\right)\tag{14}$$

On the basis of quantile theory, the power regulation and transmission security constraints are equivalent to

$$-\alpha_{i}Q\left(\beta\mid\mathbf{1}^{T}\Delta\tilde{R}_{t}\right)\leq ru_{t,i},\quad \alpha_{i}Q\left(1-\beta\mid\mathbf{1}^{T}\Delta\tilde{R}_{t}\right)\leq rd_{t,i}\tag{15}$$

$$\begin{aligned}&P_{t,L}^{0}+Q\left(1-\beta\mid s_{L}^{T}\Delta\tilde{R}_{t}\right)\leq C_{L},\\&-C_{L}\leq P_{t,L}^{0}+Q\left(\beta\mid s_{L}^{T}\Delta\tilde{R}_{t}\right)\end{aligned}\tag{16}$$

However, constraint (17) is computationally intractable due to the affine coupling between random variables ($\Delta\tilde{R}_{t}$) and the decision variables ($s_{L}^{T}$) where $s_{L}=s_{L-R}-x_{L}$, $x_{L}=s_{L-G}^{T}\alpha$. Therefore, the author transform (17) into a unified form involving a unary function $H(x)$

$$Q\left(p\mid s^{T}\xi\right)=H(x)\leq H_{0},\quad s=s_{R}-x\tag{17}$$

First, the authors establish **Property 1.** Under GMM uncertainties, $H(x)$, $H'(x)$, and $H''(x)$ are all continuous functions on $[-1,1]$. Since $H''(x)$ is continuous on its domain, **Property 2** follows-namely, $H(x)$ is a difference of convex (DC) function that can be decomposed as

$$H(x)=U(x)-V(x)\tag{18}$$

Where both $U(x)$ and $V(x)$ are convex functions. Specifically, the author locate all inflection points via binary searching and recursively construct $U(x)$ and $V(x)$ using (19)-(22), which are further proven to be second-order continuous. Consequently, the chance constraint (18) is transformed into a DC constraint $U(x)-V(x)\leq H_{0}$. And the overall CCRTD model is reformulated as a DC programming problem.

Because $U(x)$ still lacks a closed-form expression and $-V(x)$ remains concave, the DC constraints cannot be solved directly. The author approximate $U(x)$ via tis max-affine representation and linearize $V(x)$ at the current iterate $x_{\tau}$ with penalized slack variables $\pi\geq 0$ (26). Thus, the resulting deterministic DC programming problem (P2) is solved iteratively by the penalty convex-concave procedure (penalty CCP, Algorithm 1), in which each iteration reduces to a convex quadratic programming (QP) subproblem that can be efficiently solved by off-the-shelf solvers without introducing any binary variables.
