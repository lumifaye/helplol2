function normalizeSearch(value) {
  return value.toLowerCase().replaceAll('’', '').replaceAll("'", '').replaceAll('-', ' ');
}

export function filterCommands(commands, query) {
  const words = normalizeSearch(query).trim().split(/\s+/).filter(Boolean);
  return commands.filter(command => {
    const searchable = normalizeSearch(`${command.title} ${command.keywords}`);
    return words.every(word => searchable.includes(word));
  });
}

export function nextIndex(index, direction, length) {
  if (length === 0) return -1;
  return (index + direction + length) % length;
}

export function isPaletteShortcut(event, editable) {
  if (event.defaultPrevented || event.isComposing || event.repeat || event.altKey) return false;
  if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') return true;
  return event.key === '/' && !event.metaKey && !event.ctrlKey && !event.shiftKey && !editable;
}
