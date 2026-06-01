import { Pencil, Plus, Search, Trash2, UserCheck, UsersRound } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useEffect, useMemo, useState } from 'react';
import { AdminHeader } from '../components/navigation/AdminHeader.jsx';
import { Modal } from '../components/ui/Modal.jsx';
import { useLanguage } from '../hooks/useLanguage.js';
import { listResponsiblePeople } from '../services/responsibleService.js';
import { getAssetUrl } from '../utils/formatters.js';

export function PeopleManagementPage() {
  const { t } = useLanguage();
  const [people, setPeople] = useState([]);
  const [search, setSearch] = useState('');
  const [personToDelete, setPersonToDelete] = useState(null);

  useEffect(() => {
    listResponsiblePeople().then(setPeople);
  }, []);

  const filteredPeople = useMemo(() => {
    const normalizedSearch = search.trim().toLowerCase();

    if (!normalizedSearch) {
      return people;
    }

    return people.filter((person) => person.name.toLowerCase().includes(normalizedSearch));
  }, [people, search]);

  function confirmDelete() {
    setPeople((current) => current.filter((person) => person.id !== personToDelete.id));
    setPersonToDelete(null);
  }

  return (
    <>
      <AdminHeader title={t('managePeople')} />

      <main className="people-page">
        <section className="people-toolbar">
          <div>
            <span className="people-eyebrow">{t('peopleTeam')}</span>
            <h1>{t('managePeople')}</h1>
            <p>{t('peopleCopy')}</p>
          </div>

          <Link className="people-create-link" to="/responsaveis/novo">
            <Plus size={18} />
            <span>{t('newResponsible')}</span>
          </Link>
        </section>

        <section className="people-summary" aria-label={t('peopleSummary')}>
          <article>
            <UsersRound size={20} />
            <strong>{people.length}</strong>
            <span>{t('people')}</span>
          </article>
          <article>
            <UserCheck size={20} />
            <strong>{filteredPeople.length}</strong>
            <span>{t('results')}</span>
          </article>
        </section>

        <section className="people-panel">
          <div className="people-panel-header">
            <div>
              <h2>{t('registeredResponsible')}</h2>
              <p>{t('recordsFound', { count: filteredPeople.length })}</p>
            </div>

            <label className="people-search">
              <Search size={18} />
              <input value={search} onChange={(event) => setSearch(event.target.value)} placeholder={t('searchPerson')} />
            </label>
          </div>

          {filteredPeople.length ? (
            <div className="people-grid">
              {filteredPeople.map((person) => (
                <article className="person-card" key={person.id}>
                  <img src={person.avatar} alt={person.name} />
                  <div>
                    <span>{t('responsibleLabel')}</span>
                    <h3>{person.name}</h3>
                    <p>{t('personLinked')}</p>
                  </div>
                  <div className="person-actions">
                    <Link to="/responsaveis/novo" title={t('editResponsible')}>
                      <Pencil size={17} />
                    </Link>
                    <button type="button" title={t('deleteResponsible')} onClick={() => setPersonToDelete(person)}>
                      <Trash2 size={17} />
                    </button>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="people-empty">
              <UsersRound size={36} />
              <p>{t('noPeople')}</p>
            </div>
          )}
        </section>
      </main>

      <Modal
        open={Boolean(personToDelete)}
        title={t('deleteResponsibleTitle')}
        message={t('deleteResponsibleMessage')}
        image={getAssetUrl('warning.jpg')}
        onClose={() => setPersonToDelete(null)}
        onConfirm={confirmDelete}
      />
    </>
  );
}
