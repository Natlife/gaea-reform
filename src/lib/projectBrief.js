export function createProjectBrief({ project, quantity, timing, material }, labels) {
  if (!/^[1-9]\d*$/.test(String(quantity)) || Number(quantity) > 100000)
    throw new RangeError('Invalid quantity');
  const projectIndex = Number(project);
  if (
    !Number.isInteger(projectIndex) ||
    projectIndex < 0 ||
    projectIndex >= labels.briefOptions.length
  )
    throw new RangeError('Invalid project');
  return [
    'GAEA / PROJECT BRIEF',
    `${labels.briefProject}: ${labels.briefOptions[projectIndex]}`,
    `${labels.briefQuantity}: ${quantity}`,
    `${labels.briefTiming}: ${String(timing).trim().slice(0, 120) || '—'}`,
    `${labels.briefMaterial}: ${String(material).trim().slice(0, 1500) || '—'}`,
    '',
    labels.briefHint,
  ].join('\n');
}
