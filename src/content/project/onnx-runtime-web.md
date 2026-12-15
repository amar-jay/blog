---
title: AI on Web
github: https://github.com/amar-jay/first-onnx
website: https://bert-psi.vercel.app
tags: ["DL", "AI", "web-dev"]
hidden: true
---

Running AI models on Web.

Using Onnx-runtime-web to run _BERT_ for sentimental analysis on the web.

This repository contains a simple implementation of _ONNX_ (Open Neural Network Exchange) using the microsoft/xtremedistil-l6-h256-uncased model. The ONNX model is located in the onnx/model.py file, and we've also provided the exported classifier model in both onnx/classifier.onnx and onnx/classifier_int8.onnx formats.

#### Model Information

- Model Used: microsoft/xtremedistil-l6-h256-uncased
- ONNX Model Location: `onnx/model.py`
- Exported Classifier Models: `onnx/classifier.onnx` and `onnx/classifier_int8.onnx`
- Colab Notebook: [notebook](https://colab.research.google.com/drive/1XSZRQf1T1ZZcJEEo4ofNtS4g8BNadjbR?usp=sharing)
