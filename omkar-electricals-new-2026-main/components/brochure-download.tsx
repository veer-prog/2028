'use client'

export function BrochureDownload() {
  const handleBrochureDownload = async () => {
    try {
      const response = await fetch('https://blobs.vusercontent.net/blob/Omkar%20Electricals%20Brochure1_compressed-pLpry6tyhAYN0R7b5XYU7TTscEdytl.pdf')
      const blob = await response.blob()
      const url = window.URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url
      a.download = 'Omkar_Electricals_Brochure.pdf'
      document.body.appendChild(a)
      a.click()
      window.URL.revokeObjectURL(url)
      document.body.removeChild(a)
    } catch (error) {
      console.error('Failed to download brochure:', error)
    }
  }

  return (
    <button
      onClick={handleBrochureDownload}
      className="inline-flex items-center gap-3 px-8 py-3 rounded font-medium hover:opacity-90 transition font-inter cursor-pointer text-white"
      style={{ backgroundColor: '#e81717' }}
    >
      Download Brochure
      <img
        src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-removebg-preview%20%2820%29-O93XTCqx94FrgBLROhZZAeM2mTPMj7.png"
        alt=""
        width={18}
        height={18}
      />
    </button>
  )
}
