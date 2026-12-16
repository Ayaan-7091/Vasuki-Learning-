import { jsPDF } from 'jspdf'

function loadImageAsDataUrl(src) {
  return new Promise((resolve) => {
    const img = new Image()
    img.crossOrigin = 'anonymous'
    img.onload = () => {
      try {
        const canvas = document.createElement('canvas')
        canvas.width = img.naturalWidth
        canvas.height = img.naturalHeight
        const ctx = canvas.getContext('2d')
        ctx.drawImage(img, 0, 0)
        resolve({
          dataUrl: canvas.toDataURL('image/png'),
          width: img.naturalWidth,
          height: img.naturalHeight,
        })
      } catch {
        resolve(null)
      }
    }
    img.onerror = () => resolve(null)
    img.src = src
  })
}

export async function generateScoreReportPdf({
  candidateName = '',
  examType,
  overallBand,
  rawAverage,
  descriptor,
  skills,
}) {
  const doc = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' })
  const pageW = doc.internal.pageSize.getWidth()
  const pageH = doc.internal.pageSize.getHeight()
  const margin = 18

  const now = new Date()
  const formattedDate = now.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })
  const isoDate = now.toISOString().slice(0, 10)

  // Subtle top accent bar
  doc.setFillColor(43, 43, 69) // #2B2B45
  doc.rect(0, 0, pageW, 6, 'F')
  doc.setFillColor(162, 59, 104) // #A23B68
  doc.rect(0, 6, pageW, 2, 'F')

  // Brand Logo
  const logo = await loadImageAsDataUrl('/vasuki-hero-logo.png')
  let cursorY = 18
  if (logo) {
    const logoH = 19
    const logoW = (logo.width / logo.height) * logoH
    doc.addImage(logo.dataUrl, 'PNG', margin, cursorY, logoW, logoH)
  } else {
    doc.setFont('helvetica', 'bold')
    doc.setFontSize(22)
    doc.setTextColor(43, 43, 69)
    doc.text('VASUKI', margin, cursorY + 10)
    doc.setFontSize(10)
    doc.setTextColor(162, 59, 104)
    doc.text('Spoken English & IELTS', margin, cursorY + 16)
  }

  // Right-aligned Report Date & Tag
  doc.setFont('helvetica', 'bold')
  doc.setFontSize(10)
  doc.setTextColor(162, 59, 104)
  doc.text('IELTS BAND SCORE REPORT', pageW - margin, cursorY + 6, { align: 'right' })

  doc.setFont('helvetica', 'normal')
  doc.setFontSize(9.5)
  doc.setTextColor(90, 90, 110)
  doc.text(`Date: ${formattedDate}`, pageW - margin, cursorY + 12.5, { align: 'right' })
  doc.text(
    `Module: ${examType === 'academic' ? 'IELTS Academic' : 'IELTS General Training'}`,
    pageW - margin,
    cursorY + 18,
    { align: 'right' }
  )

  cursorY += 28
  doc.setDrawColor(225, 225, 232)
  doc.line(margin, cursorY, pageW - margin, cursorY)

  const trimmedName = candidateName.trim()
  if (trimmedName) {
    cursorY += 8
    doc.setFont('helvetica', 'normal')
    doc.setFontSize(9.5)
    doc.setTextColor(90, 90, 110)
    doc.text('Candidate Name:', margin, cursorY)

    doc.setFont('helvetica', 'bold')
    doc.setFontSize(11)
    doc.setTextColor(43, 43, 69)
    doc.text(trimmedName, margin + 30, cursorY)
    cursorY += 6
  } else {
    cursorY += 10
  }

  // Overall Band Summary Banner
  doc.setFillColor(43, 43, 69) // #2B2B45
  doc.roundedRect(margin, cursorY, pageW - margin * 2, 42, 5, 5, 'F')

  doc.setFont('helvetica', 'bold')
  doc.setFontSize(9)
  doc.setTextColor(227, 197, 210) // #E3C5D2
  doc.text('ESTIMATED OVERALL IELTS BAND', margin + 10, cursorY + 11)

  doc.setFontSize(34)
  doc.setTextColor(255, 255, 255)
  doc.text(overallBand.toFixed(1), margin + 10, cursorY + 28)

  doc.setFont('helvetica', 'bold')
  doc.setFontSize(12)
  doc.setTextColor(255, 255, 255)
  doc.text(descriptor.title, margin + 45, cursorY + 20)

  doc.setFont('helvetica', 'normal')
  doc.setFontSize(10)
  doc.setTextColor(227, 197, 210)
  doc.text(`${descriptor.level}  |  Raw Average: ${rawAverage.toFixed(2)}`, margin + 45, cursorY + 28)

  // Skill Breakdown Section
  cursorY += 54
  doc.setFont('helvetica', 'bold')
  doc.setFontSize(12)
  doc.setTextColor(43, 43, 69)
  doc.text('Module Breakdown', margin, cursorY)

  cursorY += 6
  const colW = pageW - margin * 2
  const rowH = 15

  // Table header (Skill & Band Score only)
  doc.setFillColor(246, 235, 240) // #F6EBF0
  doc.roundedRect(margin, cursorY, colW, 10, 2, 2, 'F')
  doc.setFont('helvetica', 'bold')
  doc.setFontSize(9)
  doc.setTextColor(162, 59, 104)
  doc.text('SKILL', margin + 6, cursorY + 6.7)
  doc.text('BAND SCORE', pageW - margin - 6, cursorY + 6.7, { align: 'right' })

  cursorY += 12

  skills.forEach((skill, idx) => {
    if (idx % 2 === 1) {
      doc.setFillColor(250, 250, 252)
      doc.rect(margin, cursorY, colW, rowH, 'F')
    }
    doc.setDrawColor(235, 235, 240)
    doc.line(margin, cursorY + rowH, pageW - margin, cursorY + rowH)

    doc.setFont('helvetica', 'bold')
    doc.setFontSize(10.5)
    doc.setTextColor(43, 43, 69)
    doc.text(skill.label, margin + 6, cursorY + 9.5)

    doc.setFont('helvetica', 'bold')
    doc.setFontSize(11)
    doc.setTextColor(162, 59, 104)
    doc.text(skill.band.toFixed(1), pageW - margin - 6, cursorY + 9.5, { align: 'right' })

    cursorY += rowH
  })

  // Notes & Next Steps Box
  cursorY += 14
  doc.setFillColor(246, 235, 240)
  doc.roundedRect(margin, cursorY, colW, 34, 4, 4, 'F')

  doc.setFont('helvetica', 'bold')
  doc.setFontSize(10)
  doc.setTextColor(43, 43, 69)
  doc.text('Official IELTS Rounding & Next Steps', margin + 8, cursorY + 10)

  doc.setFont('helvetica', 'normal')
  doc.setFontSize(9)
  doc.setTextColor(65, 65, 85)
  doc.text(
    'Your overall band is the average of all four skills, rounded to the nearest 0.5 (.25 rounds up to .5, and .75 rounds up to the next whole band).',
    margin + 8,
    cursorY + 17,
    { maxWidth: colW - 16 }
  )
  doc.text(
    'Want a personalized study roadmap to boost your score? Book a Free 1-Hour Demo Class with VASUKI.',
    margin + 8,
    cursorY + 28,
    { maxWidth: colW - 16 }
  )

  // Branded Footer
  const footerY = pageH - 22
  doc.setFillColor(43, 43, 69)
  doc.rect(0, footerY, pageW, 22, 'F')

  doc.setFont('helvetica', 'bold')
  doc.setFontSize(9.5)
  doc.setTextColor(255, 255, 255)
  doc.text('VASUKI Learning  |  Spoken English, IELTS, SOP & Interview Prep', margin, footerY + 9)

  doc.setFont('helvetica', 'normal')
  doc.setFontSize(8.5)
  doc.setTextColor(227, 197, 210)
  doc.text(
    'Email: vasukilearning.contact@gmail.com   |   Instagram: @vasuki_learning   |   Max 5 Students / Batch',
    margin,
    footerY + 15.5
  )

  doc.save(`VASUKI-IELTS-Score-Report-${isoDate}.pdf`)
}
