import { useMemo, useState } from 'react';
import { getAssetUrl } from '../../utils/formatters.js';
import { useLanguage } from '../../hooks/useLanguage.js';
import { Button } from '../ui/Button.jsx';
import { FormField } from './FormField.jsx';

const initialForm = {
  title: '',
  description: '',
  capacity: '',
  responsible: '',
  category: 'Palestra',
  date: '',
  time: '',
};

const uploadPlaceholder = getAssetUrl('upload.png');

export function EventForm({ event, responsiblePeople, submitLabel, onSubmit }) {
  const { t } = useLanguage();
  const [form, setForm] = useState(() => ({ ...initialForm, ...event }));
  const [preview, setPreview] = useState(event?.image || uploadPlaceholder);
  const isUploadPlaceholder = preview === uploadPlaceholder;
  const categories = useMemo(() => [
    { value: 'Palestra', label: t('categoryLecture') },
    { value: 'Música', label: t('categoryMusic') },
    { value: 'Workshop', label: t('categoryWorkshop') },
    { value: 'Tecnologia', label: t('categoryTechnology') },
    { value: 'Cultural', label: t('categoryCultural') },
  ], [t]);

  function updateField(name, value) {
    setForm((current) => ({ ...current, [name]: value }));
  }

  function handleImage(event) {
    const file = event.target.files?.[0];
    if (file) setPreview(URL.createObjectURL(file));
  }

  function handleSubmit(event) {
    event.preventDefault();
    onSubmit({ ...form, image: preview });
  }

  return (
    <form className="event-form" onSubmit={handleSubmit}>
      <div className="form-grid">
        <div className="form-column">
          <FormField label={t('title')}>
            <input value={form.title} onChange={(event) => updateField('title', event.target.value)} required />
          </FormField>
          <FormField label={t('description')}>
            <textarea value={form.description} onChange={(event) => updateField('description', event.target.value)} required />
          </FormField>
          <FormField label={t('capacity')}>
            <input type="number" value={form.capacity} placeholder={t('maxPeople')} onChange={(event) => updateField('capacity', event.target.value)} required />
          </FormField>
        </div>

        <div className="form-column">
          <FormField label={t('responsible')}>
            <select value={form.responsible} onChange={(event) => updateField('responsible', event.target.value)} required>
              <option value="">{t('selectResponsible')}</option>
              {responsiblePeople.map((person) => (
                <option key={person.id} value={person.name}>{person.name}</option>
              ))}
            </select>
          </FormField>
          <FormField label={t('image')}>
            <span className={`upload-box ${isUploadPlaceholder ? 'upload-box--placeholder' : ''}`.trim()}>
              <input type="file" accept="image/*" onChange={handleImage} />
              <img src={preview} alt={t('preview')} />
            </span>
          </FormField>
          <div className="inline-fields">
            <FormField label={t('date')}>
              <input type="date" value={form.date} onChange={(event) => updateField('date', event.target.value)} required />
            </FormField>
            <FormField label={t('time')}>
              <input type="time" value={form.time} onChange={(event) => updateField('time', event.target.value)} required />
            </FormField>
          </div>
          <FormField label={t('eventType')}>
            <select value={form.category} onChange={(event) => updateField('category', event.target.value)}>
              {categories.map((category) => <option key={category.value} value={category.value}>{category.label}</option>)}
            </select>
          </FormField>
        </div>
      </div>
      <div className="form-actions">
        <Button type="submit">{submitLabel}</Button>
      </div>
    </form>
  );
}
