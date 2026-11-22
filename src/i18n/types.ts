import type { MessageKeys, NestedKeyOf } from "next-intl";
import type { Messages } from "@/messages/en";

/** Any full translation key, e.g. "cart.title" (checked at compile time). */
export type MessageKey = MessageKeys<Messages, NestedKeyOf<Messages>>;
