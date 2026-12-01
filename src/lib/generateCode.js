export default function generateCode() {
  const date = new Date();
  const year = date.getFullYear();
  const digits = Math.floor(1000 + Math.random() * 9000);

  return `CMP-${year}-${digits}`;
}
