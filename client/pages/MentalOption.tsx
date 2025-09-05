import { useParams } from "react-router-dom";

const CONTENT: Record<string,string> = {
  therapy: `Therapy helps people explore thoughts, feelings, and behavior with a trained professional. Sessions are collaborative and evidence-based.`,
  psychiatry: `Psychiatry focuses on diagnosis and medical management of mental health conditions, often combining therapy with medication when needed.`,
  adhd: `ADHD is a neurodevelopmental condition that affects attention, executive function, and activity levels. Treatment includes behavioral strategies and sometimes medication.`,
  cancer: `Cancer care integrates psychological support for patients navigating diagnosis, treatment, and survivorship.`,
  personality: `Personality disorders require structured therapy approaches such as DBT and long-term support.`,
  gift: `Gift Therapy - creative interventions tailored to individual needs.`,
  couples: `Couples therapy focuses on relationship patterns, communication, and conflict resolution.`,
};

export default function MentalOptionPage(){
  const { slug } = useParams();
  const key = (slug||'').toLowerCase();
  const content = CONTENT[key] || "Information coming soon.";

  return (
    <main className="container py-12">
      <h1 className="text-3xl font-bold mb-4">{(slug||'').replace('-', ' ')}</h1>
      <p className="text-sm text-muted-foreground">{content}</p>
      <div className="mt-6">
        <h3 className="text-lg font-semibold">Suggested resources</h3>
        <ul className="mt-3 list-disc pl-5 text-sm text-muted-foreground">
          <li>Read about evidence-based treatments</li>
          <li>Find a specialist in your city</li>
          <li>Try a short self-assessment</li>
        </ul>
      </div>
    </main>
  );
}
