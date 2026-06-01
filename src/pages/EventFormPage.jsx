import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { CalendarPlus, ImagePlus, UsersRound } from 'lucide-react';
import { AdminHeader } from '../components/navigation/AdminHeader.jsx';
import { EventForm } from '../components/forms/EventForm.jsx';
import { Modal } from '../components/ui/Modal.jsx';
import { useLanguage } from '../hooks/useLanguage.js';
import { getEventById, saveEvent } from '../services/eventService.js';
import { listResponsiblePeople } from '../services/responsibleService.js';
import { getAssetUrl } from '../utils/formatters.js';

export function EventFormPage({ mode }) {
  const { t } = useLanguage();
  const { id } = useParams();
  const navigate = useNavigate();
  const [event, setEvent] = useState(null);
  const [responsiblePeople, setResponsiblePeople] = useState([]);
  const [modal, setModal] = useState(null);
  const isEdit = mode === 'edit';

  useEffect(() => {
    listResponsiblePeople().then(setResponsiblePeople);
    if (isEdit) getEventById(id).then(setEvent);
  }, [id, isEdit]);

  async function handleSubmit(payload) {
    await saveEvent(payload);
    setModal({
      title: isEdit ? t('updateEvent') : t('createEvent'),
      message: isEdit ? t('eventUpdated') : t('eventCreated'),
    });
  }

  if (isEdit && !event) return null;

  return (
    <>
      <AdminHeader title={isEdit ? t('updateEvent') : t('createEvent')} backTo="/eventos" />
      <main className="event-editor-page">
        <section className="event-editor-hero">
          <div>
            <span className="event-editor-eyebrow">{isEdit ? t('editRegistration') : t('eventEditorNew')}</span>
            <h1>{isEdit ? t('eventEditorTitleEdit') : t('eventEditorTitleCreate')}</h1>
            <p>{t('eventEditorCopy')}</p>
          </div>

          <div className="event-editor-notes" aria-label={t('formSummary')}>
            <article>
              <CalendarPlus size={20} />
              <span>{t('dateAndTime')}</span>
            </article>
            <article>
              <UsersRound size={20} />
              <span>{t('responsible')}</span>
            </article>
            <article>
              <ImagePlus size={20} />
              <span>{t('eventImage')}</span>
            </article>
          </div>
        </section>

        <section className="event-editor-card">
          <div className="event-editor-card-header">
            <div>
              <span>{t('form')}</span>
              <h2>{isEdit ? t('eventData') : t('eventDetails')}</h2>
            </div>
            <p>{isEdit ? t('reviewBeforeSave') : t('fieldsAppear')}</p>
          </div>

          <EventForm
            event={event}
            responsiblePeople={responsiblePeople}
            submitLabel={isEdit ? t('updateEvent') : t('createEvent')}
            onSubmit={handleSubmit}
          />
        </section>
      </main>
      <Modal
        open={Boolean(modal)}
        title={modal?.title}
        message={modal?.message}
        image={getAssetUrl('emoteAcess.png')}
        confirmText={t('ok')}
        onClose={() => navigate('/eventos')}
        onConfirm={() => navigate('/eventos')}
      />
    </>
  );
}
