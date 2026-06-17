import { useDeckState } from '../deck/DeckContext.jsx'
import CodeBlock from '../components/CodeBlock.jsx'
import Heatmap from '../components/Heatmap.jsx'

const CODE = `import librosa
import librosa.display
import matplotlib.pyplot as plt

# 1. Carrega o audio (16 kHz e bom para voz)
y, sr = librosa.load("audio.wav", sr=16000)

# 2. Extrai 13 MFCCs -> matriz (13, n_frames)
mfccs = librosa.feature.mfcc(y=y, sr=sr, n_mfcc=13)

# 3. (opcional) normaliza cada coeficiente
mfccs = (mfccs - mfccs.mean(axis=1, keepdims=True)) \\
        / (mfccs.std(axis=1, keepdims=True) + 1e-8)

print(mfccs.shape)   # (13, n_frames)

# 4. Visualiza o resultado
librosa.display.specshow(mfccs, x_axis="time", sr=sr)
plt.colorbar(); plt.title("MFCC"); plt.tight_layout()
plt.show()`

// per step: how many lines are lit, and which block is "current"
const STEPS = [
  { lit: 3, current: [1, 3] },
  { lit: 6, current: [5, 6] },
  { lit: 9, current: [8, 9] },
  { lit: 13, current: [11, 13] },
  { lit: 21, current: [16, 21] },
]

export default function PythonCode() {
  const { step } = useDeckState()
  const s = STEPS[Math.min(step, STEPS.length - 1)]

  return (
    <>
      <div className="eyebrow anim">Exemplo em Python</div>
      <h2 className="title anim">
        13 MFCCs com <span className="accent">librosa</span>
      </h2>

      <div className="code-wrap anim">
        <CodeBlock code={CODE} lit={s.lit} current={s.current} />

        <div className="heatmap-box glass">
          <h5>Saída · specshow(mfccs)</h5>
          {step >= 4 ? (
            <Heatmap rows={13} cols={70} progress={1} seed={11} />
          ) : (
            <div
              className="heatmap-canvas"
              style={{
                display: 'grid',
                placeItems: 'center',
                background: 'rgba(8,12,26,0.5)',
                color: '#5f7099',
                fontFamily: 'var(--font-mono)',
                fontSize: '0.8rem',
                textAlign: 'center',
                padding: '1rem',
              }}
            >
              avance para rodar →
            </div>
          )}
          <div className="heatmap-axis">
            <span>tempo →</span>
            <span>13 coef.</span>
          </div>
        </div>
      </div>
    </>
  )
}
