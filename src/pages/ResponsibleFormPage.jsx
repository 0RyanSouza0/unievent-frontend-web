import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Camera, ShieldCheck, UserPlus, UsersRound } from 'lucide-react';
import { AdminHeader } from '../components/navigation/AdminHeader.jsx';
import { Button } from '../components/ui/Button.jsx';
import { FormField } from '../components/forms/FormField.jsx';
import { Modal } from '../components/ui/Modal.jsx';
import { useLanguage } from '../hooks/useLanguage.js';
import { getAssetUrl } from '../utils/formatters.js';

export function ResponsibleFormPage() {
  const { t } = useLanguage();
  const [name, setName] = useState('');
  const [preview, setPreview] = useState(getAssetUrl('avatar-placeholder.png'));
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();

  function submit(event) {
    event.preventDefault();
    setOpen(true);
  }

  function handleImage(event) {
    const file = event.target.files?.[0];
    if (file) setPreview(URL.createObjectURL(file));
  }

  return (
    <>
      <AdminHeader title={t('createResponsible')} backTo="/responsaveis" />
      <main className="responsible-editor-page">
        <section className="responsible-editor-hero">
          <div>
            <span className="responsible-editor-eyebrow">{t('responsibleNewEyebrow')}</span>
            <h1>{t('responsibleNewTitle')}</h1>
            <p>{t('responsibleNewCopy')}</p>
          </div>

          <div className="responsible-editor-notes" aria-label={t('formSummary')}>
            <article>
              <UserPlus size={20} />
              <span>{t('accessProfile')}</span>
            </article>
            <article>
              <UsersRound size={20} />
              <span>{t('organizerTeam')}</span>
            </article>
            <article>
              <ShieldCheck size={20} />
              <span>{t('responsibleForEvents')}</span>
            </article>
          </div>
        </section>

        <section className="responsible-editor-card">
          <div className="responsible-editor-card-header">
            <div>
              <span>{t('form')}</span>
              <h2>{t('responsibleData')}</h2>
            </div>
            <p>{t('responsibleHint')}</p>
          </div>

          <form className="responsible-form" onSubmit={submit}>
            <FormField label={t('responsibleName')}>
              <input placeholder={t('responsibleName')} value={name} onChange={(event) => setName(event.target.value)} required />
            </FormField>

            <FormField label={t('profilePhoto')}>
              <span className="profile-upload-box">
                <input type="file" accept="image/*" onChange={handleImage} />
                <img src={preview} alt={t('responsiblePreviewAlt')} />
                <span><Camera size={18} />{t('changePhoto')}</span>
              </span>
            </FormField>

            <div className="responsible-form-actions">
              <Button type="submit">{t('send')}</Button>
            </div>
          </form>
        </section>
      </main>
      <Modal
        open={open}
        title={t('createResponsible')}
        message={t('responsibleCreated')}
        image={getAssetUrl('emoteAcess.png')}
        confirmText={t('ok')}
        onClose={() => navigate('/responsaveis')}
        onConfirm={() => navigate('/responsaveis')}
      />
    </>
  );
}
