import { Router, type IRouter } from "express";
import { and, count, eq, min } from "drizzle-orm";
import { db, postReactionsTable } from "@workspace/db";
import {
  ListReactionsResponse,
  SetReactionBody,
  SetReactionResponse,
  getGuestbookSmiley,
} from "@workspace/api-zod";

const router: IRouter = Router();

/** Totals per post and smiley; the smiley that was used first stays in front. */
const reactionCounts = () =>
  db
    .select({
      postSlug: postReactionsTable.postSlug,
      smileyId: postReactionsTable.smileyId,
      count: count(),
    })
    .from(postReactionsTable)
    .groupBy(postReactionsTable.postSlug, postReactionsTable.smileyId)
    .orderBy(min(postReactionsTable.createdAt));

router.get("/reactions", async (_req, res): Promise<void> => {
  res.set("Cache-Control", "no-store");
  res.json(ListReactionsResponse.parse(await reactionCounts()));
});

// shortcut: visitors are only told apart by a random browser id, so someone
// determined can inflate a count; add rate limiting if that ever happens.
router.post("/reactions", async (req, res): Promise<void> => {
  const parsed = SetReactionBody.safeParse(req.body);
  if (!parsed.success || !getGuestbookSmiley(parsed.data.smileyId)) {
    res.status(400).json({ error: "Please choose a smiley from the guestbook." });
    return;
  }

  const { active, ...reaction } = parsed.data;
  if (active) {
    await db.insert(postReactionsTable).values(reaction).onConflictDoNothing();
  } else {
    await db.delete(postReactionsTable).where(and(
      eq(postReactionsTable.postSlug, reaction.postSlug),
      eq(postReactionsTable.smileyId, reaction.smileyId),
      eq(postReactionsTable.visitorId, reaction.visitorId),
    ));
  }
  res.json(SetReactionResponse.parse(await reactionCounts()));
});

export default router;
