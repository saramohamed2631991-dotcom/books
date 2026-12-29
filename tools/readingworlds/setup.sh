#!/bin/sh
# Run in a COPY of this folder: fetches the 3D library and font, then builds out/index.html
npm pack three@0.160.0 && tar xzf three-0.160.0.tgz
npm pack @fontsource/baloo-bhaijaan-2@6.0.1 && mkdir -p f && tar xzf fontsource-baloo-bhaijaan-2-6.0.1.tgz -C f
python3 content.py; python3 mk.py
