# AURELIA IA (InverBot) 📈🤖

**Aurelia IA** es una plataforma Fintech predictiva que utiliza redes neuronales de aprendizaje profundo (**LSTM** y **GRU**) combinadas con análisis de sentimiento financiero usando Procesamiento de Lenguaje Natural (**FinBERT**).

El objetivo principal de la aplicación es anticipar el comportamiento del mercado accionario fusionando datos técnicos históricos (OHLCV) con el impacto mediático de las noticias en tiempo real.

> [!WARNING]
> **Nota sobre el Conjunto de Datos y Predicciones:**  
> Todos los modelos predictivos en este repositorio fueron **entrenados con datos históricos hasta Julio de 2025**. Por lo tanto, las predicciones generadas y mostradas en el Dashboard corresponden a ese marco temporal.

---

## 🚀 Características Principales

- **Arquitectura Multimodal:** Fusión de variables numéricas puras de la bolsa con variables categóricas de sentimiento textual.
- **Modelos Evaluados:** LSTM (1 y 2 capas), GRU (1 y 2 capas) y TCN.
- **Interfaz Premium:** Frontend diseñado con principios de *Glassmorphism*, modo oscuro profundo, y visualizaciones interactivas impulsadas por Chart.js.
- **Simulación Estratégica:** Entorno visual para simular la rentabilidad de un portafolio de inversión si se siguieran estrictamente las recomendaciones del modelo IA.

---

## 🛠️ Requisitos Previos

Asegúrate de tener instalados los siguientes componentes antes de correr el proyecto en local:

- **Python 3.10 o superior** (Testeado hasta Python 3.13)
- `pip` (Gestor de paquetes de Python)
- `git`

---

## ⚙️ Instrucciones de Ejecución en Local

Sigue estos pasos para arrancar el servidor y explorar la plataforma desde tu máquina:

### 1. Clonar el repositorio
Abre una terminal y clona este proyecto en tu entorno local:
```bash
git clone https://github.com/Exael74/PTIA-INVERBOT.git
cd PTIA-INVERBOT
```

### 2. (Opcional) Crear un Entorno Virtual
Es altamente recomendable usar un entorno virtual para no tener conflictos con librerías globales:
```bash
python -m venv venv

# Activar en Windows:
venv\Scripts\activate
# Activar en macOS/Linux:
source venv/bin/activate
```

### 3. Instalar las Dependencias
Instala todas las librerías de Inteligencia Artificial (TensorFlow, Keras), procesamiento de datos (Pandas) y backend (Flask):
```bash
pip install -r requirements.txt
```

### 4. Levantar el Servidor
Ejecuta el archivo principal mediante el servidor WSGI:
```bash
python wsgi.py
```

### 5. Ver la Aplicación
Cuando el servidor indique que está corriendo sin errores, abre tu navegador web favorito (Chrome, Edge, Safari) e ingresa a:
👉 **http://localhost:5000** o **http://127.0.0.1:5000**

---

## 📁 Estructura del Proyecto

- `app/`: Contiene la lógica del backend.
  - `routes.py`: Endpoints del API (Flask).
  - `services.py`: Carga de modelos pre-entrenados, escaladores, y rutinas de web scraping.
  - `templates/`: Archivos HTML del Frontend.
  - `static/`: Recursos estáticos (CSS Vanilla, JS, Imágenes).
- `diagramas_arquitectura.md`: Diagramas detallados del flujo de datos y la arquitectura técnica.
- `wsgi.py`: Punto de entrada del servidor web.
- `requirements.txt`: Lista de dependencias estrictas del proyecto.

---
**Desarrollado como proyecto de Inteligencia Artificial y Mercados Financieros.**
