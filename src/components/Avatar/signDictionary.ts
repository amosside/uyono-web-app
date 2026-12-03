import signsData from "../../lib/nsl-translator/nsl/data/signs.json";
import type {SignEntry} from "../../lib/nsl-translator/nsl/types";

export const SIGN_DICTIONARY = signsData as SignEntry[];

export function getSignById( signId: string): SignEntry | undefined {
  return SIGN_DICTIONARY.find(
    (sign) => sign.id === signId
  );
}