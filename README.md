# minimax-h3-image-comfyui-free

ComfyUI workflow presets and VRAM-offload calculator for **MiniMax H3-Image**—a `33.1B`-parameter dense single-stream Diffusion Transformer (DiT) paired with the **Qwen3-VL-32B** text encoder (layer 50 hidden states).
<img width="1376" height="768" alt="images1" src="https://github.com/user-attachments/assets/4076b713-8234-4218-b7b7-ef0d9966a89a" />
<img width="1264" height="848" alt="images2" src="https://github.com/user-attachments/assets/ea900b70-0097-4a8e-b417-fd6c3432109b" />

## Core Capabilities

- **Ultra-Fast 6-Step Sampling (`CFG = 1`)**: Distilled for 6 sampling steps with classifier-free guidance disabled—no negative prompts required.
- **Up to 16 MP Native Output**: Generates native `4096×4096` square or `6272×2688` (21:9) frames in a single pass.
- **16-Reference Multi-Image Editing**: Accepts up to 16 reference images simultaneously inside one unified checkpoint for consistent character and scene edits.
- **Local & Quantized ComfyUI Paths**: Full weights run on 32GB–48GB GPUs (e.g., RTX 5090), while community GGUF/INT8 quants with RAM offload and tiled VAE scale down to 8GB–14GB VRAM.
<img width="738" height="324" alt="images3" src="https://github.com/user-attachments/assets/9e93a7af-9f1f-493d-8bdb-7b0244d0e7ab" />
<img width="1376" height="768" alt="images4" src="https://github.com/user-attachments/assets/7e41f2ba-0a06-497b-b914-b33fba803e58" />

```json
{
  "checkpoint": "minimax_h3_image_dit_33b.gguf",
  "text_encoder": "qwen3_vl_32b_layer50",
  "steps": 6,
  "cfg": 1.0,
  "tiled_vae": true
}
```

Compute quantization & offload profiles with `src/vramPlan.ts` (`workflows/h3_6step_comfyui.json`).
<img width="896" height="1200" alt="images5" src="https://github.com/user-attachments/assets/52f31f6d-ede5-4fc6-aa78-1d635baf176a" />
  <img width="547" height="365" alt="images6" src="https://github.com/user-attachments/assets/f9d79bde-6974-46e1-9cf9-42c886955ab3" />

<details>
<summary>ComfyUI Graph & Sample Captures (7)</summary>

<img width="1200" height="896" alt="images7" src="https://github.com/user-attachments/assets/a4c50e65-fd58-4db5-92ac-9c6c1d9740a7" />

</details>
