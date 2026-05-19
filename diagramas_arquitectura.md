# Diagramas de Arquitectura y Procesamiento - InverBot

Este documento detalla visualmente la estructura y los flujos de datos del sistema **InverBot** (Aurelia IA), abarcando desde la arquitectura general hasta los detalles del procesamiento multimodal y las redes neuronales.

---

## 1. Arquitectura General del Sistema InverBot

El sistema sigue una arquitectura cliente-servidor tradicional orientada a micro-módulos, donde Flask actúa como el cerebro orquestador que conecta la interfaz de usuario con los modelos de Inteligencia Artificial y las fuentes de datos externas.

```mermaid
graph TD
    %% Nodos Principales
    Client[Cliente Web / Frontend UI<br/>HTML + Tailwind + Chart.js]
    FlaskAPI[Flask API Backend<br/>Rutas RESTful]
    
    %% Servicios
    subgraph Lógica de Negocio
        Services[Módulo de Servicios<br/>services.py]
        Scraper[Scraper de Noticias<br/>BeautifulSoup]
        PredModel[Carga de Modelos y Predicción]
    end
    
    %% Externos
    subgraph Fuentes de Datos
        YFinance[(API yFinance<br/>OHLCV)]
        NewsSite[(Business Insider<br/>Noticias web)]
    end
    
    %% IA
    subgraph Modelos de Machine Learning
        FinBERT[FinBERT<br/>NLP HuggingFace]
        LSTM[Modelos Pre-entrenados<br/>.keras / .h5]
    end

    %% Relaciones
    Client <-->|Peticiones HTTP/JSON| FlaskAPI
    FlaskAPI <--> Services
    
    Services -->|Descarga series temporales| YFinance
    Services -->|Petición de artículos| NewsSite
    NewsSite --> Scraper
    Scraper -->|Textos crudos| FinBERT
    FinBERT -->|Scores de sentimiento| Services
    
    Services -->|Genera Secuencias| PredModel
    PredModel -->|Inferencia| LSTM
    LSTM -->|Precios Predichos| PredModel
    PredModel --> FlaskAPI
```

### Descripción:
- **Frontend**: Interfaz puramente visual que consume datos vía endpoints estandarizados.
- **Backend (Flask)**: Recibe la petición (ej. "Predice AAPL para el último mes").
- **Módulo de Servicios**: Se encarga del trabajo pesado. Llama asíncronamente a la API de Yahoo Finance para los precios y hace Web Scraping de portales financieros.
- **Motores IA**: El NLP (FinBERT) procesa las noticias y el modelo de Deep Learning (LSTM/GRU) procesa las series temporales combinadas.

---

## 2. Flujo de Procesamiento Multimodal (OHLCV + Noticias)

Este diagrama ilustra el *pipeline* de datos. La característica principal de InverBot es que es **multimodal**: no solo confía en el precio pasado (análisis técnico), sino que fusiona el contexto de las noticias del mundo real (análisis fundamental).

```mermaid
flowchart TD
    %% Entradas
    A[Datos Históricos OHLCV<br/>yFinance] --> C[Limpieza de Datos Numéricos<br/>Tratamiento de nulos]
    B[Noticias Financieras<br/>Scraping] --> D[Tokenización NLP]
    
    %% Procesamiento Sentimiento
    D --> E[Inferencia en FinBERT]
    E --> F[Cálculo de Score de Sentimiento<br/>Positivo/Negativo/Neutro]
    F --> G[Aplicación de Promedio Móvil<br/>Suavizado de la señal]
    
    %% Fusión Multimodal
    C --> H{Fusión Multimodal por Fecha}
    G --> H
    
    %% Transformación Final
    H --> I[Escalado MinMaxScaler<br/>Rango 0 a 1]
    I --> J[Creación de Ventanas de Tiempo<br/>Generación de secuencias 3D]
    J --> K[Entrada Tensor al Modelo DL]

    classDef fusion fill:#8B5CF6,stroke:#fff,stroke-width:2px,color:#fff;
    class H fusion;
```

### Descripción:
- **Ruta Técnica (Izquierda)**: Extrae precios de Apertura, Alto, Bajo, Cierre y Volumen, limpiando anomalías.
- **Ruta NLP (Derecha)**: Los textos pasan por FinBERT. Dado que las noticias fluctúan violentamente cada hora, se les aplica un **Promedio Móvil** para suavizar el "ruido" mediático.
- **Fusión**: Ambas rutas convergen en un único *Dataset*. Este dataset se normaliza usando escaladores (`MinMaxScaler`) pre-guardados (para evitar filtración de datos o *Data Leakage*) y luego se divide en secuencias de tiempo (ej. los últimos 60 intervalos) que es el formato exigido por las redes recurrentes.

---

## 3. Diagrama del Componente Principal (FinBERT + LSTM + Fusión)

Este es el acercamiento a nivel matemático/estructural de cómo la Inteligencia Artificial procesa la información en el momento exacto de la inferencia.

```mermaid
graph TD
    %% Input de texto
    subgraph NLP Pathway
        Text[Texto: Noticias] --> Tokenizer[Tokenizador BERT]
        Tokenizer --> FinBERT_Model[Capa Oculta FinBERT]
        FinBERT_Model --> Softmax[Capa Softmax]
        Softmax --> SentimentVector[Vector de Sentimiento<br/>Dimensión: 1]
    end

    %% Input financiero
    subgraph Technical Pathway
        Price[OHLCV] --> TechVector[Vector Técnico<br/>Dimensión: 5]
    end

    %% Fusión y Entrada a Recurrente
    SentimentVector --> Concat((Concatenación<br/>Dimensión: 6))
    TechVector --> Concat
    
    subgraph Deep Learning Sequence Architecture
        Concat --> TimeDistributed[Generación de Secuencia temporal t, t-1... t-n]
        TimeDistributed --> InputLayer[Capa de Entrada]
        InputLayer --> RNN1[Capa Recurrente<br/>LSTM / GRU - 64 units]
        RNN1 --> Dropout[Capa Dropout<br/>Prevención Overfitting 20%]
        Dropout --> RNN2[Capa Recurrente Oculta<br/>LSTM / GRU - 32 units]
        RNN2 --> DenseLayer[Capa Densa Fully Connected]
    end
    
    %% Output Final
    DenseLayer --> InverseScale[Escalador Inverso]
    InverseScale --> Output[Predicción del Precio $]

    classDef nn fill:#10B981,stroke:#fff,stroke-width:2px,color:#fff;
    class RNN1,RNN2 nn;
```

### Descripción:
- **Vectores de Características**: Se generan simultáneamente el vector técnico (5 variables: OHLCV) y el vector de sentimiento (1 variable agregada).
- **Concatenación**: Se fusionan en un único tensor multivariado de dimensión 6.
- **Arquitectura LSTM/GRU**:
  - Las capas recurrentes (marcadas en verde) reciben bloques de datos temporales secuenciales. A diferencia de una red normal, estas capas tienen memoria interna que les permite "recordar" qué pasó en el bloque temporal anterior.
  - La capa **Dropout** apaga neuronas aleatoriamente durante el entrenamiento para evitar que el modelo se memorice los datos, forzándolo a encontrar patrones generalizables reales.
  - Finalmente, la capa **Densa** aplana la información en un solo número continuo, al cual se le aplica un escalado inverso para devolverlo a valores de dinero reales (USD).
