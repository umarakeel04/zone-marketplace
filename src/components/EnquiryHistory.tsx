import { useEffect, useRef, useState } from "react";
import { X } from "lucide-react";
import { getListingById } from "../data/marketplace";
import { deleteDemoEnquiry, readDemoEnquiries } from "../utils/storage";

export type HistoryProps = {
  onClose: () => void;
  onOpen: (id: string) => void;
  onDelete?: (id: string) => void;
};

export default function EnquiryHistory({ onClose, onOpen, onDelete }: HistoryProps) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [confirmId, setConfirmId] = useState<string | null>(null);
  const [error, setError] = useState(false);
  const [notice, setNotice] = useState("");
  const [records, setRecords] = useState(() => {
    try { return readDemoEnquiries(window.localStorage); }
    catch { return null; }
  });
  useEffect(() => { dialog.current?.showModal(); }, []);
  function remove(id: string) {
    try {
      const remaining = deleteDemoEnquiry(window.localStorage, id);
      if (!remaining) throw new Error("Cannot update local storage");
      setRecords(remaining);
      onDelete?.(id);
      setConfirmId(null);
      setError(false);
      setNotice("Enquiry deleted.");
      dialog.current?.querySelector<HTMLButtonElement>("header button")?.focus();
    } catch {
      setError(true);
    }
  }

  return (
    <dialog className="enquiry-history" ref={dialog} aria-labelledby="history-title" onClose={onClose}>
      <header>
        <h2 id="history-title">My enquiries</h2>
        <button aria-label="Close enquiry history" onClick={() => dialog.current?.close()}><X /></button>
      </header>
      <p>Demo enquiries stay in this browser. They haven’t been sent to suppliers.</p>
      <span role="status">{notice}</span>
      {error && <p role="alert">Couldn’t delete the enquiry. Check your browser’s storage settings.</p>}
      {!records ? <p role="alert">Unable to read this browser’s saved enquiries.</p> :
        !records.length ? <p>No enquiries saved yet.</p> :
        records.map(record => {
          const listing = getListingById(record.listingId);
          return (
            <article key={record.id}>
              <time dateTime={record.createdAt}>{new Date(record.createdAt).toLocaleDateString("en-IN")}</time>
              <h3>{listing?.name ?? "Unavailable business"}</h3>
              <p>{record.message}</p>
              {record.quantity && <p>{record.quantity}</p>}
              {record.preferredDate && <p>Expected by {record.preferredDate}</p>}
              <small>Reference {record.id}</small>
              <div className="history-actions">
                {listing && <button onClick={() => {
                  onClose();
                  onOpen(listing.id);
                }}>View business ↗</button>}
                {confirmId !== record.id && (
                  <button className="delete-enquiry" onClick={() => {
                    setNotice("");
                    setError(false);
                    setConfirmId(record.id);
                  }}>Delete</button>
                )}
              </div>
              {confirmId === record.id && (
                <div className="confirm-delete" role="group" aria-label="Confirm deletion">
                  <p>Delete this enquiry from this browser? This can’t be undone.</p>
                  <div className="history-actions">
                    <button autoFocus onClick={() => { setConfirmId(null); setError(false); }}>Cancel</button>
                    <button className="delete-enquiry" onClick={() => remove(record.id)}>Delete enquiry</button>
                  </div>
                </div>
              )}
            </article>
          );
        })}
    </dialog>
  );
}
