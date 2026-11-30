const repo = 'https://github.com/gathan101/PriesstessTL'

export const release = {
  version: '0.3.0',
  size: '±6,4 MB',
  installer: `${repo}/releases/download/v0.3.0/DaikanTL_0.3.0_x64-setup.exe`,
  msi: `${repo}/releases/download/v0.3.0/DaikanTL_0.3.0_x64_en-US.msi`,
  all: `${repo}/releases`,
}

export const requirements = [
  { label: 'OS', value: 'Windows 10/11 64-bit' },
  { label: 'RAM', value: 'Minimal 8 GB' },
  { label: 'Penyimpanan', value: '300 MB kosong' },
  { label: 'Koneksi', value: 'Internet (untuk AI)' },
  { label: 'API key', value: 'Bawa sendiri, gratis dari Google AI Studio' },
]
