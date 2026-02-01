import htmlToPdfmake from 'html-to-pdfmake'
import type { TDocumentDefinitions } from 'pdfmake/interfaces'

export const usePdfExport = () => {
  const exportToPDF = async (title: string, htmlContent: string) => {
    try {
      // Dynamic imports to reduce initial bundle size
      const pdfMakeModule = await import('pdfmake/build/pdfmake')
      const pdfFontsModule = await import('pdfmake/build/vfs_fonts')

      const pdfMake = pdfMakeModule.default

      const pdfFonts: any = pdfFontsModule.default || pdfFontsModule

      ;(pdfMake as any).vfs = pdfFonts.pdfMake?.vfs || pdfFonts

      const html = htmlToPdfmake(htmlContent, {
        defaultStyles: {
          p: { margin: [0, 5, 0, 10], lineHeight: 1.5 },
        },
      })

      const documentDefinition: TDocumentDefinitions = {
        pageSize: 'A4',
        pageMargins: [50, 60, 50, 60], // Standard margins
        header: {
          text: 'Note App Export',
          alignment: 'right',
          color: '#aaaaaa',
          fontSize: 9,
          margin: [0, 20, 50, 0],
        },
        footer: (currentPage, pageCount) => {
          return {
            text: `${currentPage} / ${pageCount}`,
            alignment: 'center',
            color: '#aaaaaa',
            fontSize: 9,
            margin: [0, 20, 0, 0],
          }
        },
        content: [
          // Title
          {
            text: title,
            fontSize: 24,
            bold: true,
            color: '#000000',
            margin: [0, 0, 0, 5],
          },
          // Date
          {
            text: new Date().toLocaleDateString(),
            fontSize: 10,
            color: '#666666',
            margin: [0, 0, 0, 20],
          },
          // Divider line
          {
            canvas: [
              {
                type: 'line',
                x1: 0,
                y1: 0,
                x2: 495, // 595 (A4 width) - 100 (margins)
                y2: 0,
                lineWidth: 1,
                lineColor: '#eeeeee',
              },
            ],
            margin: [0, 0, 0, 20],
          },
          // Content
          html,
        ],
        defaultStyle: {
          fontSize: 11,
          color: '#333333',
        },
      }

      const safeTitle = title.replaceAll(/[^a-z0-9]/gi, '_').substring(0, 30)
      const filename = `${safeTitle || 'notatka'}.pdf`

      pdfMake.createPdf(documentDefinition).download(filename)
    } catch (error) {
      console.error('PDF Export failed:', error)
      throw new Error('Nie udało się wygenerować pliku PDF.')
    }
  }

  return { exportToPDF }
}
