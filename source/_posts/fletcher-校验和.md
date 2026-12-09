---
title: Fletcher 校验和
copyright_author: HIOPLE
copyright_type: original
date: 2026-11-21 17:27:00
cover: /img/crc.png
tags:
  - 技术
categories:
  - tech
---
# 累加和

对于数据 $D$ ，将其按照一定的规则分块为 $D_{1},D_{2},\dots,D_{n}$ （比如每 $8$ 位分一块，不足一块的在末尾或前端补 $0$ ）， 选择模数 $M$ ，累加和 $S$ 为

$$
S = \left ( \sum_{i}D_{i} \right ) \mod M
$$

接收方根据数据将数据计算 $S$ 与发送放接在数据后的校验和比较。另一种方式是发送方直接输出和的补码形式 $C = (-S)\mod M$ ，接收方算出 $S$ 后直接与 $C$ 相加（ $(S+C) \mod M$ ），等于 $0$ 则校验结果为正确。

# Fletche 校验和

对于数据 D ，将其按照一定的规则分块为 $D_{1},D_{2},\dots,D_{n}$ 。取模数 $M$ （一般为 $2^d - 1，$ $d$ 为 $M$ 的位宽)。有两个和

$$
\begin{aligned}
A_{i} = (A_{i-1} + D_{i}) \mod M \\
B_{i} = (B_{i-1} + A_{i}) \mod M
\end{aligned}
$$

其中 $A_{0} = 0$ ，$B_{0} = 0$ 从而

$$
A = \sum_{i=1}^n A_{i} \\
B = \sum_{i=1}^n B_{i} = \sum_{j=1}^n
\sum_{i=1}^jD_{i}\mod M = \sum_{j=1}^n (n-j+1)D_{j} \mod M
$$

校验和为两项的拼接或按规则组合。由于第二项包含了数据块按位置加权的信息，记录了数据的顺序。假设任意两个 $D_{i}$ 交换，累加和相等，而 Flechter 和不相等。相比累加和， Fletcher 校验和记录了数据了顺序信息，可以检测数据因为错位导致的不匹配。

# Adler 校验和

Adler 校验和是 Fletcher 校验和的变体，与 Fletcher 校验和的不同点是它把 $A_{0}$ ， $B_{0}$ 初始化为 $A_{0} = 1$， $B_{0} = 0$ ，并使用**小于 $2^d$ 的最大质数**作为 $M$ 的值。
