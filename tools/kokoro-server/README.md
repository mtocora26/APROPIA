# Servidor de voz Kokoro (en tu computador)

Devuelve audio WAV por HTTP con voces naturales. Escucha solo en `127.0.0.1:8787`.

## Encenderlo
- `npm run dev` lo enciende y lo apaga con la app (`tools/kokoro.mjs`).
- Sin la app en local, en Windows: doble clic en `iniciar.bat`.
- Linux: `/opt/kokoro-tts/venv/bin/python3 tools/kokoro-server/server.py`

## Instalarlo en Windows
```powershell
py -3.12 -m venv $HOME\kokoro\venv
& $HOME\kokoro\venv\Scripts\python.exe -m pip install kokoro-onnx soundfile
```
En `~/kokoro/models` van `kokoro-v1.0.onnx` y `voices-v1.0.bin`, de la versión `model-files-v1.0` de
github.com/thewh1teagle/kokoro-onnx. Con la instalación en otra carpeta, define `KOKORO_HOME`.

## Cómo lo usa la app
- Si no está encendido, la app usa las voces del navegador.
- En apropia.vercel.app (en este computador): Pronunciación → Voz → «Kokoro». El navegador puede pedir permiso para
  conectarse a este equipo.
- En el celular no hay servidor: allí suenan las voces del dispositivo.
- Voces por idioma: `VOICE_FOR` en `server.py` (inglés `af_heart`, italiano `if_sara`, español `ef_dora`, francés `ff_siwis`).
