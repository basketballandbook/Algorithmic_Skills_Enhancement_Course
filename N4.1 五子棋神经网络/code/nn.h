#ifndef NN_H                        // 防止这个头文件被重复包含
#define NN_H                        // 定义 NN_H 标记

#include "features.h"               // 需要 FEATURE_N 等定义

#define NN_IN 16                    /* 输入层：16 个特征 */
#define NN_HID 12                   /* 隐藏层：12 个神经元 */
#define NN_OUT 1                    /* 输出层：1 个数，越接近 1 越像好棋 */

struct Net {                        // 神经网络结构体
    double w1[NN_HID][NN_IN];       /* 输入层 -> 隐藏层：12×16 个权重 */
    double b1[NN_HID];              // 隐藏层：12 个偏置
    double w2[NN_HID];              /* 隐藏层 -> 输出层：12 个权重 */
    double b2;                      // 输出层：1 个偏置
};

/* 用种子初始化随机权重，范围大约是 -0.5 ~ 0.5 */
void net_init(Net *net, unsigned long seed); // 声明初始化函数

/* 前向计算：x[16] -> hidden[12] -> 输出 */
double net_forward(Net *net, const double x[NN_IN], double hidden[NN_HID]); // 声明前向函数

/* 训练一条数据：前向 -> 算误差 -> 反向 -> 改权重，返回本条损失 */
double net_train_one(Net *net, const double x[NN_IN], int label, // 网络、输入、标签
                     double lr, double hidden[NN_HID]);           // 学习率、隐藏输出

/* 保存 / 读取权重，成功返回 1 */
int net_save(Net *net, const char *path); // 声明保存权重的函数
int net_load(Net *net, const char *path); // 声明读取权重的函数

#endif                              // 头文件结束
