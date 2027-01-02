import { useEffect, useRef, useState } from "react";
import { X } from "lucide-react";
import { getListingById } from "../data/marketplace";
import { readDemoEnquiries } from "../utils/storage";

export default function EnquiryHistory({ onClose, onOpen }: {
  onClose: () => void;
  onOpen: (id: string) => void;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [records] = useState(() => {
    try { return readDemoEnquiries(window.localStorage); }
    catch { return null; }
  });
  useEffect(() => { dialog.current?.showModal(); }, []);
  return (
    <dialog className="enquiry-history" ref={dialog} aria-labelledby="history-title" onClose={onClose}>
      <header>
        <h2 id="history-title">My enquiries</h2>
        <button aria-label="Close enquiry history" onClick={() => dialog.current?.close()}><X /></button>
      </header>
      <p>Demo enquiries stay in this browser. They haven’t been sent to suppliers.</p>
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
              {listing && <button onClick={() => {
                dialog.current?.close();
                onOpen(listing.id);
              }}>View business ↗</button>}
            </article>
          );
        })}
    </dialog>
  );
}
