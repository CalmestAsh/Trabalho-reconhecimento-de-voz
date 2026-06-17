import Cover from '../slides/00-Cover.jsx'
import Context from '../slides/01-Context.jsx'
import WhatAreMFCC from '../slides/02-WhatAreMFCC.jsx'
import Pipeline from '../slides/03-Pipeline.jsx'
import PreFraming from '../slides/04-PreFraming.jsx'
import FFTSpectrum from '../slides/05-FFTSpectrum.jsx'
import MelFilterbank from '../slides/06-MelFilterbank.jsx'
import LogDCT from '../slides/07-LogDCT.jsx'
import Applications from '../slides/08-Applications.jsx'
import PythonCode from '../slides/09-PythonCode.jsx'
import ProsCons from '../slides/10-ProsCons.jsx'
import Team from '../slides/11-Team.jsx'

/**
 * Background targets. The persistent 3D canvas lerps its uniforms toward
 * `bg` so transitions between slides feel like one continuous morphing scene.
 * colors are [r,g,b] in 0..1.
 */
export const slides = [
  {
    id: 'cover',
    component: Cover,
    notes: [
      'Boa tarde! Nosso tema é MFCC — Mel-Frequency Cepstral Coefficients, uma das formas mais usadas de representar áudio para máquinas.',
      'A ideia central: em vez de entregar o som cru para o computador, extraímos poucos números que descrevem o som de um jeito parecido com o nosso ouvido.',
      'Vou apresentar com os colegas Enzo, Bruno e Jean. No fim ficamos abertos para perguntas.',
    ],
    drift: [0.15, -0.08],
    steps: 2,
    bg: { colorA: [0.1, 0.45, 1.0], colorB: [0.55, 0.2, 1.0], intensity: 1.0, speed: 0.6, cameraZ: 6, noiseScale: 1.4 },
  },
  {
    id: 'context',
    component: Context,
    notes: [
      'Antes do MFCC, o problema. Um segundo de fala gravado a 16 kHz já são 16 mil amostras — muita informação e muita redundância.',
      'O modelo não precisa de tudo isso. Ele precisa das características que de fato distinguem um som do outro.',
      'É aí que entra a extração de features: comprimir o sinal em poucos números que guardam o conteúdo sonoro. E o MFCC é, há décadas, a feature padrão para fala e locutor.',
    ],
    drift: [-0.8, 0.4],
    steps: 4,
    bg: { colorA: [0.1, 0.6, 1.0], colorB: [0.2, 0.3, 0.9], intensity: 0.85, speed: 0.5, cameraZ: 6.5, noiseScale: 1.8 },
  },
  {
    id: 'what',
    component: WhatAreMFCC,
    notes: [
      'Mas o que os MFCCs são, afinal? São coeficientes que descrevem a forma do espectro — a textura do som, o que faz um "a" soar diferente de um "i".',
      'O truque é usar a escala mel, inspirada na audição humana. A gente distingue muito bem frequências baixas e cada vez pior as altas.',
      'Repare na animação: as mesmas frequências, de 200 Hz a 8 kHz, se comprimem nas altas quando passam para a escala mel — exatamente como o ouvido faz.',
    ],
    drift: [0.9, 0.2],
    steps: 3,
    bg: { colorA: [0.2, 0.9, 1.0], colorB: [0.5, 0.3, 1.0], intensity: 1.0, speed: 0.7, cameraZ: 5.5, noiseScale: 2.2 },
  },
  {
    id: 'pipeline',
    component: Pipeline,
    notes: [
      'Calcular o MFCC é uma sequência de 6 etapas. Vou acender uma de cada vez para a gente ver o caminho do sinal cru até os coeficientes.',
      'Pré-ênfase realça as altas; janelamento corta em quadros curtos; a FFT dá o espectro; o filterbank mel agrupa em bandas perceptuais.',
      'Depois o log ajusta o volume do jeito que percebemos, e a DCT descorrelaciona, deixando só 12 ou 13 coeficientes. Nos próximos slides detalho cada etapa.',
    ],
    drift: [0.6, -0.7],
    steps: 6,
    bg: { colorA: [0.2, 0.8, 1.0], colorB: [0.9, 0.3, 0.8], intensity: 1.1, speed: 0.9, cameraZ: 5, noiseScale: 2.6 },
  },
  {
    id: 'preframing',
    component: PreFraming,
    notes: [
      'Etapas 1 e 2: preparar o sinal. A pré-ênfase dá um ganho nas altas frequências, que na fala são mais fracas.',
      'Em seguida, o janelamento: cortamos o áudio em quadros de uns 25 milissegundos, com passo de 10. Em janelas tão curtas a fala é praticamente estável.',
      'E por que a janela de Hamming? Ela suaviza as bordas de cada quadro. Sem isso, o corte abrupto cria vazamento espectral — frequências falsas que sujam a FFT.',
    ],
    drift: [-0.5, -0.7],
    steps: 3,
    bg: { colorA: [0.15, 0.7, 1.0], colorB: [0.4, 0.25, 1.0], intensity: 0.9, speed: 0.8, cameraZ: 5.5, noiseScale: 2.0 },
  },
  {
    id: 'fft',
    component: FFTSpectrum,
    notes: [
      'Etapa 3: a FFT. Cada quadro vira um espectro de potência, ou seja, quanta energia há em cada frequência.',
      'Os picos que aparecem no gráfico são as formantes — as ressonâncias do trato vocal. São elas que distinguem as vogais, um "é" de um "ó".',
      'Só que esse espectro cru ainda é detalhado demais, com centenas de valores. O próximo passo é agrupá-lo do jeito que o ouvido faz.',
    ],
    drift: [0.8, 0.55],
    steps: 2,
    bg: { colorA: [0.3, 0.6, 1.0], colorB: [0.7, 0.3, 1.0], intensity: 1.05, speed: 1.1, cameraZ: 5, noiseScale: 3.0 },
  },
  {
    id: 'mel',
    component: MelFilterbank,
    notes: [
      'Etapa 4: o filterbank mel. São filtros triangulares posicionados na escala mel — estreitos nas frequências baixas e largos nas altas.',
      'Cada filtro soma a energia da sua faixa. Com isso saímos de uns 256 valores do espectro para algo entre 9 e 40 bandas.',
      'O resultado é a energia por banda mel: um resumo perceptual do espectro, bem mais compacto e alinhado com a audição.',
    ],
    drift: [-0.9, 0.15],
    steps: 3,
    bg: { colorA: [0.9, 0.4, 0.9], colorB: [0.3, 0.4, 1.0], intensity: 1.1, speed: 0.9, cameraZ: 5, noiseScale: 2.8 },
  },
  {
    id: 'logdct',
    component: LogDCT,
    notes: [
      'Etapas 5 e 6, que finalmente geram os coeficientes. Primeiro o logaritmo das energias mel — porque percebemos volume de forma logarítmica, não linear.',
      'Depois a DCT, a Transformada Discreta do Cosseno. Ela descorrelaciona as bandas e concentra a informação nos primeiros valores.',
      'A gente mantém só os 12 ou 13 primeiros coeficientes. À direita está o resultado: a matriz MFCC, coeficientes no eixo vertical e tempo no horizontal.',
    ],
    drift: [0.35, 0.85],
    steps: 3,
    bg: { colorA: [0.6, 0.3, 1.0], colorB: [0.9, 0.35, 0.7], intensity: 1.15, speed: 0.8, cameraZ: 4.8, noiseScale: 3.2 },
  },
  {
    id: 'apps',
    component: Applications,
    notes: [
      'Onde isso é usado na prática? Praticamente em todo sistema que processa áudio.',
      'Reconhecimento de fala em assistentes como Siri e Alexa; identificação de locutor, que é biometria de voz; e detecção de emoção pelo tom.',
      'Também classificação de áudio — gênero musical, instrumentos, sons de ambiente — e diarização, que separa quem falou o quê numa reunião ou podcast.',
    ],
    drift: [0.7, -0.5],
    steps: 6,
    bg: { colorA: [0.2, 0.7, 1.0], colorB: [0.5, 0.3, 1.0], intensity: 1.0, speed: 0.7, cameraZ: 5.5, noiseScale: 2.0 },
  },
  {
    id: 'code',
    component: PythonCode,
    notes: [
      'Na prática, extrair MFCC é simples. Com a biblioteca librosa, em Python, são poucas linhas.',
      'A gente carrega o áudio em 16 kHz, chama mfcc com n_mfcc igual a 13, e opcionalmente normaliza cada coeficiente para estabilizar o treino.',
      'O retorno é uma matriz 13 por número de quadros. No fim, o specshow desenha exatamente o mapa de calor que aparece à direita.',
    ],
    drift: [-0.6, 0.3],
    steps: 5,
    bg: { colorA: [0.15, 0.55, 1.0], colorB: [0.3, 0.25, 0.9], intensity: 0.8, speed: 0.5, cameraZ: 6, noiseScale: 1.6 },
  },
  {
    id: 'proscons',
    component: ProsCons,
    notes: [
      'Fazendo o balanço. A favor: o MFCC é compacto, uns 13 números por quadro, rápido de treinar, e é perceptualmente motivado — um padrão consolidado há décadas.',
      'Do outro lado, ele é sensível a ruído e a mudanças de microfone ou de canal.',
      'E os modelos end-to-end de hoje, com deep learning, muitas vezes preferem o mel-espectrograma cru e aprendem a representação sozinhos. Ainda assim, o MFCC continua excelente como baseline.',
    ],
    drift: [0.5, 0.6],
    steps: 5,
    bg: { colorA: [0.2, 0.6, 1.0], colorB: [0.7, 0.3, 0.9], intensity: 0.95, speed: 0.7, cameraZ: 5.5, noiseScale: 2.2 },
  },
  {
    id: 'team',
    component: Team,
    notes: [
      'É isso! Recapitulando: o MFCC transforma áudio cru em poucos coeficientes que descrevem o som como o ouvido humano percebe.',
      'Obrigado pela atenção. Estamos abertos a perguntas sobre o pipeline, as aplicações ou a implementação.',
    ],
    drift: [0.05, 0.8],
    steps: 2,
    bg: { colorA: [1.0, 0.75, 0.35], colorB: [1.0, 0.35, 0.6], intensity: 1.2, speed: 0.5, cameraZ: 6, noiseScale: 1.5 },
  },
]
