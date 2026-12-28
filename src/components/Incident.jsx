import { useLanguage } from '../i18n/LanguageContext.jsx';

const STEPS = ['stop', 'detected', 'job', 'notified', 'repaired'];

export function IncidentButton({ incident, onTrigger }) {
  const { t } = useLanguage();
  return (
    <button type="button" className="trigger" onClick={onTrigger} disabled={Boolean(incident)}>
      {incident ? t.incident.running : t.incident.trigger}
    </button>
  );
}

/**
 * La catena delle conseguenze: ogni passo si spunta quando accade davvero
 * nella simulazione. Su telefono resta visibile solo il passo in corso.
 */
export function IncidentSteps({ incident }) {
  const { t } = useLanguage();
  const i = t.incident;
  if (!incident) return null;
  const next = STEPS.find((s) => incident[s] === undefined);

  return (
    <ol className="steps" role="status">
      {STEPS.map((step) => (
        <li key={step} data-state={incident[step] !== undefined ? 'done' : step === next ? 'now' : 'todo'}>
          {step === 'repaired' && incident.repaired !== undefined ? i.done(Math.round(incident.down)) : i.steps[step]}
        </li>
      ))}
    </ol>
  );
}
