import { useRef, useState, type FC } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { getListReactionsQueryKey, useListReactions, useSetReaction } from '@workspace/api-client-react';
import { getGuestbookSmiley } from '@workspace/api-zod/guestbook-smileys';
import { guestbookSmileyUrl } from './guestbook-message';
import { PICKER_SMILEYS } from './guestbook-smiley-picker';

const VISITOR_KEY = 'blog-reactions-visitor';

const read = (key: string) => {
  try {
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
};
const save = (key: string, value: string) => {
  try {
    window.localStorage.setItem(key, value);
  } catch {
    // The reaction still holds for this visit.
  }
};

/** A random id per browser, so the same visitor counts once per smiley. */
let visitorId = '';
const getVisitorId = () => {
  if (!visitorId) {
    visitorId = read(VISITOR_KEY) ?? crypto.randomUUID();
    save(VISITOR_KEY, visitorId);
  }
  return visitorId;
};

// Defined once, so React only calls it when the picker opens.
const showWhenOpened = (element: HTMLElement | null) => element?.scrollIntoView({ block: 'nearest' });

/** Smiley reactions under a blog post, like on Discord, with the guestbook's own smileys. */
export const PostReactions: FC<{ slug: string }> = ({ slug }) => {
  const storageKey = `blog-reactions-${slug}`;
  const queryClient = useQueryClient();
  const addRef = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);
  const [mine, setMine] = useState(() => read(storageKey)?.split(',').filter(Boolean) ?? []);
  const { data: reactions = [] } = useListReactions();
  const setReaction = useSetReaction();

  const toggle = (smileyId: string) => {
    if (setReaction.isPending) return;
    const active = !mine.includes(smileyId);
    setReaction.mutate(
      { data: { postSlug: slug, smileyId, visitorId: getVisitorId(), active } },
      {
        onSuccess: (counts) => {
          const next = active ? [...mine, smileyId] : mine.filter((id) => id !== smileyId);
          setMine(next);
          save(storageKey, next.join(','));
          queryClient.setQueryData(getListReactionsQueryKey(), counts);
        },
      },
    );
  };

  const close = () => {
    setOpen(false);
    addRef.current?.focus();
  };

  return (
    <div className="blog-reactions" lang="en" data-testid={`blog-reactions-${slug}`}
      onKeyDown={(event) => {
        if (event.key === 'Escape' && open) close();
      }}>
      <div className="blog-reactions-row" role="group" aria-label="Reactions" aria-busy={setReaction.isPending}>
        {reactions.filter((reaction) => reaction.postSlug === slug).map(({ smileyId, count }) => {
          const smiley = getGuestbookSmiley(smileyId);
          return smiley && (
            <button key={smileyId} type="button" className="blog-reaction" title={smiley.label}
              aria-label={`${smiley.label}, ${count}`} aria-pressed={mine.includes(smileyId)}
              onClick={() => toggle(smileyId)}>
              <img src={guestbookSmileyUrl(smileyId)} alt="" />
              <span>{count}</span>
            </button>
          );
        })}
        <button ref={addRef} type="button" className="blog-reaction blog-reaction-add" title="add a reaction"
          aria-label="Add a reaction" aria-expanded={open} onClick={() => setOpen(!open)}>
          <img src={guestbookSmileyUrl('gloss-hopeful')} alt="" />
          <span>+</span>
        </button>
      </div>
      {open && (
        <div ref={showWhenOpened} className="blog-reaction-picker" role="group" aria-label="Choose a smiley">
          {PICKER_SMILEYS.map((smiley) => (
            <button key={smiley.id} type="button" title={smiley.label} aria-label={smiley.label}
              aria-pressed={mine.includes(smiley.id)}
              onClick={() => {
                toggle(smiley.id);
                close();
              }}>
              <img src={guestbookSmileyUrl(smiley.id)} alt="" />
            </button>
          ))}
        </div>
      )}
      {setReaction.isError && <p className="blog-reaction-error" role="status">your reaction could not be saved.</p>}
    </div>
  );
};
