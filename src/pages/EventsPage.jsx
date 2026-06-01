import { CalendarDays, Eye, Plus, Search, Tags, Ticket, Trash2, UsersRound, Pencil } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useEffect, useMemo, useState } from 'react';
import { AdminHeader } from '../components/navigation/AdminHeader.jsx';
import { DataTable } from '../components/tables/DataTable.jsx';
import { Modal } from '../components/ui/Modal.jsx';
import { useLanguage } from '../hooks/useLanguage.js';
import { listEvents } from '../services/eventService.js';
import { formatDate, getAssetUrl } from '../utils/formatters.js';

export function EventsPage() {
  const { language, t } = useLanguage();
  const [rows, setRows] = useState([]);
  const [eventToDelete, setEventToDelete] = useState(null);
  const [search, setSearch] = useState('');

  useEffect(() => {
    listEvents().then(setRows);
  }, []);

  const filteredRows = useMemo(() => {
    const normalizedSearch = search.trim().toLowerCase();

    if (!normalizedSearch) {
      return rows;
    }

    return rows.filter((event) => (
      event.title.toLowerCase().includes(normalizedSearch)
      || event.responsible.toLowerCase().includes(normalizedSearch)
      || event.category.toLowerCase().includes(normalizedSearch)
      || event.description.toLowerCase().includes(normalizedSearch)
    ));
  }, [rows, search]);

  const summary = useMemo(() => {
    const categories = new Set(rows.map((event) => event.category));
    const totalCapacity = rows.reduce((total, event) => total + Number(event.capacity || 0), 0);

    return [
      { label: t('events'), value: rows.length, icon: CalendarDays },
      { label: t('capacity'), value: totalCapacity, icon: UsersRound },
      { label: t('categories'), value: categories.size, icon: Tags },
    ];
  }, [rows, t]);

  function getCategoryLabel(category) {
    const labels = {
      Palestra: t('categoryLecture'),
      Música: t('categoryMusic'),
      Workshop: t('categoryWorkshop'),
      Tecnologia: t('categoryTechnology'),
      Cultural: t('categoryCultural'),
    };

    return labels[category] || category;
  }

  const columns = useMemo(() => [
    { key: 'id', label: 'ID' },
    { key: 'title', label: t('title') },
    { key: 'responsible', label: t('responsible') },
    { key: 'category', label: t('eventType'), render: (row) => getCategoryLabel(row.category) },
    { key: 'date', label: t('date'), render: (row) => formatDate(row.date, language) },
    { key: 'time', label: t('time') },
    { key: 'image', label: t('image'), render: (row) => <img className="table-image" src={row.image} alt="" /> },
    { key: 'description', label: t('description'), render: (row) => <span className="event-description-cell">{row.description}</span> },
    { key: 'capacity', label: t('capacity') },
    {
      key: 'actions',
      label: t('actions'),
      render: (row) => (
        <div className="table-actions">
          <Link to={`/eventos/${row.id}/editar`} title={t('edit')}><Pencil size={18} /></Link>
          <button type="button" title={t('delete')} onClick={() => setEventToDelete(row)}><Trash2 size={18} /></button>
          <Link to="/eventos/preview" title={t('preview')}><Eye size={18} /></Link>
        </div>
      ),
    },
  ], [language, t]);

  function confirmDelete() {
    setRows((current) => current.filter((event) => event.id !== eventToDelete.id));
    setEventToDelete(null);
  }

  return (
    <>
      <AdminHeader title={t('eventsListTitle')} />
      <main className="events-page">
        <section className="events-toolbar">
          <div>
            <span className="events-eyebrow">{t('eventsRegistered')}</span>
            <h1>{t('eventsHeading')}</h1>
            <p>{t('eventsCopy')}</p>
          </div>

          <Link className="events-create-link" to="/eventos/novo">
            <Plus size={18} />
            <span>{t('newEvent')}</span>
          </Link>
        </section>

        <section className="events-summary" aria-label={t('eventsSummary')}>
          {summary.map(({ label, value, icon: Icon }) => (
            <article key={label}>
              <Icon size={20} />
              <strong>{value}</strong>
              <span>{label}</span>
            </article>
          ))}
          <article>
            <Ticket size={20} />
            <strong>{filteredRows.length}</strong>
            <span>{t('results')}</span>
          </article>
        </section>

        <section className="events-table-panel">
          <div className="events-table-header">
            <div>
              <h2>{t('allEvents')}</h2>
              <p>{t('recordsFound', { count: filteredRows.length })}</p>
            </div>

            <label className="events-search">
              <Search size={18} />
              <input
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder={t('searchEvent')}
              />
            </label>
          </div>

          <DataTable columns={columns} rows={filteredRows} emptyMessage={t('noEvents')} />
        </section>
      </main>
      <Modal
        open={Boolean(eventToDelete)}
        title={t('deleteEventTitle')}
        message={t('deleteEventMessage')}
        image={getAssetUrl('warning.jpg')}
        onClose={() => setEventToDelete(null)}
        onConfirm={confirmDelete}
      />
    </>
  );
}
