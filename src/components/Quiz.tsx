import { useState } from "react";
import { useQuiz } from "../hooks/useQuiz";
import styles from "./Quiz.module.css";

export function Quiz() {
  const { started, state, score, start, reset, selectAnswer, nextQuestion, gameFinished } = useQuiz();
  const [showConfirm, setShowConfirm] = useState(false);

  const handleBackClick = () => {
    setShowConfirm(true);
  };

  const handleConfirmBack = () => {
    setShowConfirm(false);
    reset();
  };

  if (!started) {
    return (
      <div className={styles.center}>
        <img src="/favicon.png" alt="Lietuvos herbas" className={styles.faviconIcon} />
        <h1>
          <span className={styles.yellow}>Pažink</span> 
          <span className={styles.green}> Lietuvos </span> 
          <span className={styles.red}>Heraldiką</span>
        </h1>
        <p>Lietuvos miestai, miesteliai ir kaimai turi 410 skirtingų herbų. Kiek iš jų galėtum įvardinti?</p>
        <button className={styles.button} onClick={start}>
            Žaisti
        </button>
      </div>
    );
  }

  if (gameFinished) {
    return (
      <div className={styles.center}>
        <h1>Žaidimas baigtas!</h1>
        <p>Atspėti herbai: {score.correct} / {score.total}</p>
        <button className={styles.button} onClick={start}>
            Žaisti dar kartą
        </button>
      </div>
    );
  }

  if (!state) return null;

  const { coatOfArms, answers, selected, isCorrect } = state;

  if (showConfirm) {
    return (
      <div className={styles.center}>
        <div className={styles.confirmDialog}>
          <h2>Ar tikrai norite grįžti į pradžią?</h2>
          <p>Prarasite savo progresą.</p>
          <div className={styles.confirmButtons}>
            <button className={styles.button} onClick={handleConfirmBack}>
              Taip
            </button>
            <button className={styles.button} onClick={() => setShowConfirm(false)}>
              Ne
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.quiz}>
      <div className={styles.topBar}>
        <button className={styles.backButton} onClick={handleBackClick}>
          ← Grįžti
        </button>
        <div className={styles.score}>
          {score.correct} / {score.total}
        </div>
      </div>

      <div className={styles.image}>
        <img
          src={`/coats-of-arms/${coatOfArms.filename}`}
          alt="Kurio miesto/miestelio/kaimo šis herbas?"
        />
      </div>

      <div className={styles.answers}>
        {answers.map((a) => {
          let status = "";
          if (selected) {
            if (a.id === coatOfArms.id) status = styles.correct;
            else if (a.id === selected.id) status = styles.incorrect;
          }
          return (
            <button
              key={a.id}
              className={`${styles.answer} ${status}`}
              onClick={() => selectAnswer(a)}
              disabled={!!selected}
            >
              {a.name}
            </button>
          );
        })}
      </div>

      {selected && (
        <div className={styles.info}>
          <p>
            {isCorrect ? (
              "Teisingai!"
            ) : (
              <>
                Neteisingai...<br />
                Teisingas atsakymas: {coatOfArms.name}
              </>
            )}
          </p>
          <button className={styles.button} onClick={nextQuestion}>
            Tęsti
          </button>
        </div>
      )}
    </div>
  );
}