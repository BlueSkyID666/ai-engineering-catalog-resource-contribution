/** Deterministic model for tests and the offline demo: returns the scripted replies in order. */
export function fakeModel(replies) {
  let i = 0;
  const calls = [];
  const model = async (messages) => {
    calls.push(messages.map((m) => ({ ...m })));
    if (i >= replies.length) throw new Error('fakeModel: script exhausted');
    return replies[i++];
  };
  model.calls = calls;
  return model;
}
