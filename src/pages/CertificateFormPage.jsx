import { Award, CalendarDays, FileText, UserRound } from "lucide-react";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { FormField } from "../components/forms/FormField.jsx";
import { AdminHeader } from "../components/navigation/AdminHeader.jsx";
import { Button } from "../components/ui/Button.jsx";
import { Modal } from "../components/ui/Modal.jsx";
import { useLanguage } from "../hooks/useLanguage.js";
import { saveCertificate } from "../services/certificateService.js";
import { listEvents } from "../services/eventService.js";
import { getAssetUrl } from "../utils/formatters.js";

const initialForm = {
  certificateDate: "",
  text: "",
  eventId: "",
  studentId: "",
};

export function CertificateFormPage() {
  const { t } = useLanguage();
  const [form, setForm] = useState(initialForm);
  const [events, setEvents] = useState([]);
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    listEvents().then(setEvents);
  }, []);

  function updateField(name, value) {
    setForm((current) => ({ ...current, [name]: value }));
  }

  async function submit(event) {
    event.preventDefault();
    await saveCertificate(form);
    setOpen(true);
  }

  return (
    <>
      <AdminHeader title={t('createCertificate')} backTo="/certificados" />

      <main className="certificate-editor-page">
        <section className="certificate-editor-hero">
          <div>
            <span className="certificate-editor-eyebrow">{t('certificateNewEyebrow')}</span>
            <h1>{t('certificateNewTitle')}</h1>
            <p>{t('certificateNewCopy')}</p>
          </div>

          <div
            className="certificate-editor-notes"
            aria-label={t('certificateFields')}
          >
            <article>
              <CalendarDays size={20} />
              <span>{t('certificateDate')}</span>
            </article>
            <article>
              <FileText size={20} />
              <span>{t('eventId')}</span>
            </article>
            <article>
              <UserRound size={20} />
              <span>{t('studentId')}</span>
            </article>
          </div>
        </section>

        <section className="certificate-editor-card">
          <div className="certificate-editor-card-header">
            <div>
              <span>{t('form')}</span>
              <h2>{t('certificateData')}</h2>
            </div>
            <p>{t('certificateHint')}</p>
          </div>

          <form className="certificate-form" onSubmit={submit}>
            <div className="certificate-form-grid">
              <FormField label={t('certificateDate')}>
                <input
                  type="date"
                  value={form.certificateDate}
                  onChange={(event) =>
                    updateField("certificateDate", event.target.value)
                  }
                  required
                />
              </FormField>

              <FormField label={t('eventId')}>
                <select
                  value={form.eventId}
                  onChange={(event) =>
                    updateField("eventId", event.target.value)
                  }
                  required
                >
                  <option value="">{t('selectEvent')}</option>
                  {events.map((event) => (
                    <option key={event.id} value={event.id}>
                      #{event.id} - {event.title}
                    </option>
                  ))}
                </select>
              </FormField>
              <FormField label={t('studentId')}>
                <input
                  type="number"
                  min="1"
                  placeholder="Ex: 1024"
                  value={form.studentId}
                  onChange={(event) =>
                    updateField("studentId", event.target.value)
                  }
                  required
                />
              </FormField>
              <FormField label={t('message')}>
                <textarea
                  placeholder={t('certificateTextPlaceholder')}
                  value={form.text}
                  onChange={(event) => updateField("text", event.target.value)}
                  required
                />
              </FormField>
            </div>

            <div className="certificate-preview-card">
              <Award size={34} />
              <span>{t('certificatePreview')}</span>
              <h3>
                {form.eventId
                  ? `${t('events')} #${form.eventId}`
                  : t('eventNotSelected')}
              </h3>
              <p>{form.text || t('certificateTextFallback')}</p>
              <small>{form.studentId ? `${t('studentId')} ${form.studentId}` : t('studentId')}</small>
            </div>

            <div className="certificate-form-actions">
              <Button type="submit">{t('createCertificate')}</Button>
            </div>
          </form>
        </section>
      </main>

      <Modal
        open={open}
        title={t('createCertificate')}
        message={t('certificateCreated')}
        image={getAssetUrl("emoteAcess.png")}
        confirmText={t('ok')}
        onClose={() => navigate("/certificados")}
        onConfirm={() => navigate("/certificados")}
      />
    </>
  );
}
