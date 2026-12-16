export function Flow({ steps, label }: {steps: string[]; label: string}) {
  return <figure className="flow"><figcaption className="eyebrow">{label}</figcaption><ol>
    {steps.map(step => <li key={step}>{step}</li>)}
  </ol></figure>;
}