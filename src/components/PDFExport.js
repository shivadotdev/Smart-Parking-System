import React from 'react';
import { Download, FileText } from 'lucide-react';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';

const PDFExport = ({ slots, stats }) => {
  const generatePDF = async () => {
    try {
      // Create a new PDF document
      const pdf = new jsPDF();
      
      // Add title
      pdf.setFontSize(20);
      pdf.text('Smart Parking System - Daily Report', 20, 20);
      
      // Add date
      pdf.setFontSize(12);
      pdf.text(`Generated on: ${new Date().toLocaleDateString()}`, 20, 30);
      
      // Add summary statistics
      pdf.setFontSize(16);
      pdf.text('Summary Statistics', 20, 50);
      
      pdf.setFontSize(12);
      pdf.text(`Total Slots: ${stats.totalSlots}`, 20, 65);
      pdf.text(`Occupied Slots: ${stats.occupiedSlots}`, 20, 75);
      pdf.text(`Free Slots: ${stats.freeSlots}`, 20, 85);
      pdf.text(`Reserved Slots: ${stats.reservedSlots}`, 20, 95);
      pdf.text(`Occupancy Rate: ${stats.occupancyRate}%`, 20, 105);
      
      // Add slot details
      pdf.setFontSize(16);
      pdf.text('Slot Details', 20, 125);
      
      let yPosition = 140;
      let currentPage = 1;
      
      slots.forEach((slot, index) => {
        if (yPosition > 280) {
          pdf.addPage();
          currentPage++;
          yPosition = 20;
          pdf.setFontSize(16);
          pdf.text(`Slot Details (Page ${currentPage})`, 20, yPosition);
          yPosition = 35;
        }
        
        pdf.setFontSize(10);
        const status = slot.status.charAt(0).toUpperCase() + slot.status.slice(1);
        const vehicleInfo = slot.vehicleNumber ? ` - ${slot.vehicleNumber}` : '';
        const reservedInfo = slot.reservedBy ? ` - Reserved by ${slot.reservedBy}` : '';
        
        pdf.text(`Slot ${slot.id}: ${status}${vehicleInfo}${reservedInfo}`, 20, yPosition);
        yPosition += 8;
      });
      
      // Add footer
      const pageCount = pdf.internal.getNumberOfPages();
      for (let i = 1; i <= pageCount; i++) {
        pdf.setPage(i);
        pdf.setFontSize(8);
        pdf.text(`Page ${i} of ${pageCount}`, 20, 290);
        pdf.text('Smart Parking System - Daily Report', 150, 290);
      }
      
      // Save the PDF
      pdf.save(`parking-report-${new Date().toISOString().split('T')[0]}.pdf`);
      
    } catch (error) {
      console.error('Error generating PDF:', error);
      alert('Error generating PDF report. Please try again.');
    }
  };

  const generateDetailedPDF = async () => {
    try {
      // Get the dashboard element to capture
      const element = document.getElementById('dashboard-content');
      if (!element) {
        alert('Dashboard content not found. Please try again.');
        return;
      }

      // Create canvas from the element
      const canvas = await html2canvas(element, {
        scale: 2,
        useCORS: true,
        allowTaint: true,
        backgroundColor: '#ffffff'
      });

      // Create PDF
      const pdf = new jsPDF('p', 'mm', 'a4');
      const imgWidth = 210;
      const pageHeight = 295;
      const imgHeight = (canvas.height * imgWidth) / canvas.width;
      let heightLeft = imgHeight;

      let position = 0;

      // Add image to PDF
      pdf.addImage(canvas, 'PNG', 0, position, imgWidth, imgHeight);
      heightLeft -= pageHeight;

      // Add additional pages if needed
      while (heightLeft >= 0) {
        position = heightLeft - imgHeight;
        pdf.addPage();
        pdf.addImage(canvas, 'PNG', 0, position, imgWidth, imgHeight);
        heightLeft -= pageHeight;
      }

      // Save the PDF
      pdf.save(`parking-dashboard-${new Date().toISOString().split('T')[0]}.pdf`);
      
    } catch (error) {
      console.error('Error generating detailed PDF:', error);
      alert('Error generating detailed PDF report. Please try again.');
    }
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6">
      <h3 className="text-xl font-semibold text-gray-800 dark:text-white mb-4 flex items-center">
        <FileText className="h-5 w-5 mr-2" />
        Export Reports
      </h3>
      
      <div className="space-y-4">
        <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4">
          <h4 className="font-medium text-gray-800 dark:text-white mb-2">
            Summary Report
          </h4>
          <p className="text-sm text-gray-600 dark:text-gray-300 mb-3">
            Export a text-based summary report with statistics and slot details.
          </p>
          <button
            onClick={generatePDF}
            className="flex items-center space-x-2 bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition-colors"
          >
            <Download className="h-4 w-4" />
            <span>Download Summary PDF</span>
          </button>
        </div>

        <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4">
          <h4 className="font-medium text-gray-800 dark:text-white mb-2">
            Visual Dashboard Report
          </h4>
          <p className="text-sm text-gray-600 dark:text-gray-300 mb-3">
            Export a visual report capturing the current dashboard state.
          </p>
          <button
            onClick={generateDetailedPDF}
            className="flex items-center space-x-2 bg-green-600 text-white px-4 py-2 rounded-md hover:bg-green-700 transition-colors"
          >
            <Download className="h-4 w-4" />
            <span>Download Visual PDF</span>
          </button>
        </div>
      </div>

      <div className="mt-4 p-3 bg-blue-50 dark:bg-blue-900 rounded-lg">
        <p className="text-sm text-blue-800 dark:text-blue-200">
          <strong>Note:</strong> Reports include current parking statistics, slot statuses, 
          and timestamp information. Visual reports capture the dashboard as displayed.
        </p>
      </div>
    </div>
  );
};

export default PDFExport;
