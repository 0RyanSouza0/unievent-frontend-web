import {
  Award,
  CalendarDays,
  FileText,
  Plus,
  Search,
  Trash2,
  UserRound,
} from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { AdminHeader } from "../components/navigation/AdminHeader.jsx";
import { Modal } from "../components/ui/Modal.jsx";
import { useLanguage } from "../hooks/useLanguage.js";
import { listCertificates } from "../services/certificateService.js";
import { listEvents } from "../services/eventService.js";
import { formatDate, getAssetUrl } from "../utils/formatters.js";

export function CertificatesPage() {
  const { language, t } = useLanguage();
  const [certificates, setCertificates] = useState([]);
  const [events, setEvents] = useState([]);
  const [search, setSearch] = useState("");
  const [certificateToDelete, setCertificateToDelete] = useState(null);

  useEffect(() => {
    listCertificates().then(setCertificates);
    listEvents().then(setEvents);
  }, []);

  const eventTitlesById = useMemo(() => {
    return events.reduce(
      (map, event) => ({ ...map, [event.id]: event.title }),
      {},
    );
  }, [events]);

  const filteredCertificates = useMemo(() => {
    const normalizedSearch = search.trim().toLowerCase();

    if (!normalizedSearch) {
      return certificates;
    }

    return certificates.filter((certificate) => {
      const eventTitle = eventTitlesById[certificate.eventId] || "";

      return (
        certificate.text.toLowerCase().includes(normalizedSearch) ||
        String(certificate.eventId).includes(normalizedSearch) ||
        String(certificate.studentId).includes(normalizedSearch) ||
        eventTitle.toLowerCase().includes(normalizedSearch)
      );
    });
  }, [certificates, eventTitlesById, search]);

  function confirmDelete() {
    setCertificates((current) =>
      current.filter(
        (certificate) => certificate.id !== certificateToDelete.id,
      ),
    );
    setCertificateToDelete(null);
  }

  return (
    <>
      <AdminHeader title={t('manageCertificates')} />

      <main className="certificates-page">
        <section className="certificates-toolbar">
          <div>
            <span className="certificates-eyebrow">{t('certificatesUniEvent')}</span>
            <h1>{t('manageCertificates')}</h1>
            <p>{t('certificatesCopy')}</p>
          </div>

          <Link className="certificates-create-link" to="/certificados/novo">
            <Plus size={18} />
            <span>{t('newCertificate')}</span>
          </Link>
        </section>

        <section
          className="certificates-summary"
          aria-label={t('certificatesSummary')}
        >
          <article>
            <Award size={20} />
            <strong>{certificates.length}</strong>
            <span>{t('certificates')}</span>
          </article>
          <article>
            <CalendarDays size={20} />
            <strong>{events.length}</strong>
            <span>{t('events')}</span>
          </article>
          <article>
            <FileText size={20} />
            <strong>{filteredCertificates.length}</strong>
            <span>{t('results')}</span>
          </article>
        </section>

        <section className="certificates-panel">
          <div className="certificates-panel-header">
            <div>
              <h2>{t('certificatesIssued')}</h2>
              <p>{t('recordsFound', { count: filteredCertificates.length })}</p>
            </div>

            <label className="certificates-search">
              <Search size={18} />
              <input
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder={t('searchCertificate')}
              />
            </label>
          </div>

          {filteredCertificates.length ? (
            <div className="certificates-grid">
              {filteredCertificates.map((certificate) => (
                <article className="certificate-card" key={certificate.id}>
                  <div className="certificate-card-icon">
                    <Award size={24} />
                  </div>
                  <div className="certificate-card-content">
                    <span>{t('certificate')} #{certificate.id}</span>
                    <h3>
                      {eventTitlesById[certificate.eventId] ||
                        `${t('events')} ${certificate.eventId}`}
                    </h3>
                    <p>{certificate.text}</p>
                    <div className="certificate-meta">
                      <small>
                        <CalendarDays size={15} />
                        {formatDate(certificate.certificateDate, language)}
                      </small>
                      <small>
                        <FileText size={15} />
                        {t('eventId')} {certificate.eventId}
                      </small>
                      <small>
                        <UserRound size={15} />
                        {t('studentId')} {certificate.studentId}
                      </small>
                    </div>
                  </div>
                  <button
                    type="button"
                    title={t('deleteCertificateTitle')}
                    onClick={() => setCertificateToDelete(certificate)}
                  >
                    <Trash2 size={17} />
                  </button>
                </article>
              ))}
            </div>
          ) : (
            <div className="certificates-empty">
              <Award size={36} />
              <p>{t('noCertificates')}</p>
            </div>
          )}
        </section>
      </main>

      <Modal
        open={Boolean(certificateToDelete)}
        title={t('deleteCertificateTitle')}
        message={t('deleteCertificateMessage')}
        image={getAssetUrl("warning.jpg")}
        onClose={() => setCertificateToDelete(null)}
        onConfirm={confirmDelete}
      />
    </>
  );
}
