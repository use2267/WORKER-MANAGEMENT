import { Worker, AttendanceData, AdvancesData, AttendanceStatus, Party, Design, Lot, Payment, CompanyDetails, BankAccount } from '../types';
import { calculateMonthSalary } from './calculationService';

// This function assumes jspdf and jspdf-autotable are loaded from a CDN
declare const window: any;

const PDF_TEXT_COLOR = [40, 40, 40]; // Dark Gray
const PDF_PRIMARY_COLOR = [79, 70, 229]; // Primary Indigo

const addPdfHeader = (doc: any, title: string, companyDetails: CompanyDetails) => {
    if (companyDetails.logo) {
        try {
            const img = new Image();
            img.src = companyDetails.logo;
            const imgWidth = img.width;
            const imgHeight = img.height;
            const ratio = imgWidth / imgHeight;
            const pdfImgHeight = 15;
            const pdfImgWidth = pdfImgHeight * ratio;
            doc.addImage(companyDetails.logo, 'PNG', 196 - pdfImgWidth, 15, pdfImgWidth, pdfImgHeight);
        } catch (e) {
            console.error("Failed to add logo to PDF:", e);
        }
    }

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(20);
    doc.setTextColor(...PDF_TEXT_COLOR);
    doc.text(companyDetails.factoryName, 14, 22);
    
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(12);
    doc.text(title, 14, 30);
    doc.setDrawColor(180, 180, 180);
    doc.line(14, 34, 196, 34);
};

const addPdfFooter = (doc: any, companyDetails: CompanyDetails) => {
    const pageCount = doc.internal.getNumberOfPages();
    const margin = 10;

    for (let i = 1; i <= pageCount; i++) {
        doc.setPage(i);

        const pageHeight = doc.internal.pageSize.height || doc.internal.pageSize.getHeight();
        const pageWidth = doc.internal.pageSize.width || doc.internal.pageSize.getWidth();

        // --- Add Logo Watermark ---
        if (companyDetails.logo) {
            try {
                const img = new Image();
                img.src = companyDetails.logo;
                const imgWidth = img.width;
                const imgHeight = img.height;
                const ratio = imgWidth / imgHeight;

                // Make watermark very large, about 2/3 of the page width
                const watermarkWidth = pageWidth / 1.5;
                const watermarkHeight = watermarkWidth / ratio;
                const watermarkX = (pageWidth - watermarkWidth) / 2;
                const watermarkY = (pageHeight - watermarkHeight) / 2;
                
                doc.saveGraphicsState();
                try {
                    // Set watermark transparency
                    doc.setGState(new doc.GState({opacity: 0.1})); 
                } catch (e) {
                    console.warn("jsPDF GState for opacity not supported by this version.");
                }
                
                doc.addImage(companyDetails.logo, 'PNG', watermarkX, watermarkY, watermarkWidth, watermarkHeight);
                doc.restoreGraphicsState();
            } catch (e) {
                console.error("Failed to add logo watermark to PDF:", e);
            }
        }
        // --- End Watermark ---
        
        // --- Add Page Border ---
        doc.setDrawColor(200, 200, 200); // Light grey border
        doc.setLineWidth(0.5);
        doc.rect(margin, margin, pageWidth - (margin * 2), pageHeight - (margin * 2));
        // --- End Page Border ---


        // --- Original Footer Content ---
        doc.setFontSize(8);
        doc.setFont('helvetica', 'normal');
        doc.setTextColor(120, 120, 120);
        doc.text(`Page ${i} of ${pageCount}`, pageWidth - 25, pageHeight - 10);
        doc.text(`Report generated on: ${new Date().toLocaleDateString()}`, 14, pageHeight - 10);
        doc.text(`Owner: ${companyDetails.ownerName} | Mobile: ${companyDetails.ownerMobile}`, 14, pageHeight - 15);
    }
};

const getAutoTableStyles = () => ({
    headStyles: { 
        fillColor: PDF_PRIMARY_COLOR, 
        textColor: [255, 255, 255],
        font: 'helvetica',
        fontStyle: 'bold',
        fontSize: 10,
    },
    bodyStyles: {
        font: 'helvetica',
        fontSize: 9,
        textColor: PDF_TEXT_COLOR,
    },
    alternateRowStyles: {
        fillColor: [245, 245, 245]
    },
    theme: 'striped',
});


export const generateFactoryInvoicePDF = (
    workers: Worker[],
    attendance: AttendanceData,
    advances: AdvancesData,
    month: number, // 0-11
    year: number,
    companyDetails: CompanyDetails
): void => {
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF();
    
    const monthName = new Date(year, month).toLocaleString('default', { month: 'long' });
    addPdfHeader(doc, `Monthly Salary Invoice - ${monthName} ${year}`, companyDetails);

    let totalPayable = 0, totalBonuses = 0, totalAdvances = 0, totalNet = 0;

    const tableRows = workers.map(worker => {
        const salary = calculateMonthSalary(worker, month, year, attendance[worker.id] || [], advances[worker.id] || []);
        totalPayable += salary.baseSalaryPayable;
        totalBonuses += salary.totalBonus;
        totalAdvances += salary.totalAdvances;
        totalNet += salary.netPayable;
        
        return [
            worker.name, worker.rank,
            `PKR ${salary.baseSalaryPayable.toFixed(2)}`,
            `PKR ${salary.totalBonus.toFixed(2)}`,
            `PKR ${salary.totalAdvances.toFixed(2)}`,
            `PKR ${salary.netPayable.toFixed(2)}`
        ];
    });

    // Summary
    let summaryY = 42;
    doc.setFontSize(10);
    doc.setFont('helvetica', 'normal');
    doc.text(`Total Base Salary Paid: PKR ${totalPayable.toFixed(2)}`, 14, summaryY);
    doc.text(`Total Bonuses Paid: PKR ${totalBonuses.toFixed(2)}`, 14, summaryY + 6);
    doc.text(`Total Advances Given: PKR ${totalAdvances.toFixed(2)}`, 120, summaryY);
    doc.setFont("helvetica", "bold");
    doc.text(`Total Net Payable: PKR ${totalNet.toFixed(2)}`, 120, summaryY + 6);

    doc.autoTable({
        head: [['Worker Name', 'Rank', 'Salary Payable', 'Bonus', 'Advances', 'Net Payable']],
        body: tableRows,
        startY: summaryY + 15,
        ...getAutoTableStyles(),
    });

    addPdfFooter(doc, companyDetails);
    doc.save(`factory_invoice_${year}_${String(month + 1).padStart(2, '0')}.pdf`);
};

export const generateWorkerReportPDF = (
    worker: Worker, month: number, year: number, workerAttendance: any[], workerAdvances: any[], companyDetails: CompanyDetails
) => {
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF();
    const salary = calculateMonthSalary(worker, month, year, workerAttendance, workerAdvances);
    const monthName = new Date(year, month).toLocaleString('default', { month: 'long' });

    addPdfHeader(doc, `Worker Report - ${worker.name} | ${monthName} ${year}`, companyDetails);

    if (worker.photo) {
        try { doc.addImage(worker.photo, 'JPEG', 150, 40, 40, 40); } catch (e) { console.error(e); }
    }
    
    doc.setFontSize(10);
    const details = [
        {label: "Rank:", value: worker.rank},
        {label: "Father's Name:", value: worker.fatherName},
        {label: "CNIC:", value: worker.cnic},
        {label: "Mobile:", value: worker.mobile},
        {label: "Joining Date:", value: new Date(worker.joiningDate).toLocaleDateString()},
        {label: "Machine ID:", value: worker.machineId || 'N/A'}
    ];
    details.forEach((d, i) => {
        doc.setFont('helvetica', 'bold');
        doc.text(d.label, 14, 45 + (i * 6));
        doc.setFont('helvetica', 'normal');
        doc.text(d.value, 45, 45 + (i * 6));
    });

    doc.setFontSize(12);
    doc.setFont('helvetica', 'bold');
    doc.text('Monthly Salary Summary', 14, 90);
    doc.line(14, 91, 70, 91);
    
    doc.setFontSize(10);
    const summary = [
        {label: `Total Days in ${monthName}:`, value: salary.totalDays},
        {label: "Present Days:", value: salary.presentDays},
        {label: "Absent Days:", value: salary.absentDays},
        {label: "Sundays Worked (Overtime):", value: salary.sundaysWorked},
        {label: "Base Salary:", value: `PKR ${salary.baseSalaryPayable.toFixed(2)}`},
        {label: "Total Bonus:", value: `PKR ${salary.totalBonus.toFixed(2)}`},
        {label: "Total Advances:", value: `PKR ${salary.totalAdvances.toFixed(2)}`},
    ];
    let summaryYPos = 98;
    summary.forEach((s) => {
        doc.setFont('helvetica', 'bold');
        doc.text(s.label, 14, summaryYPos);
        doc.setFont('helvetica', 'normal');
        doc.text(s.value.toString(), 75, summaryYPos);
        summaryYPos += 7;
    });

    doc.setFontSize(14);
    doc.setFont('helvetica', 'bold');
    doc.text(`Net Payable:`, 120, 135);
    doc.text(`PKR ${salary.netPayable.toFixed(2)}`, 150, 135);

    doc.autoTable({
        head: [['Date', 'Status', 'Shift', 'Stitches', 'Daily Bonus (PKR)']],
        body: workerAttendance.map(att => [new Date(att.date).toLocaleDateString(), att.status, att.shift || '-', att.stitches?.toLocaleString() || '-', att.dailyBonus?.toFixed(2) || '-']),
        startY: 150,
        ...getAutoTableStyles(),
    });
    
    if (workerAdvances.length > 0) {
        doc.autoTable({
            head: [['Date', 'Amount (PKR)']],
            body: workerAdvances.map(adv => [new Date(adv.date).toLocaleDateString(), adv.amount.toFixed(2)]),
            startY: (doc as any).lastAutoTable.finalY + 10,
            ...getAutoTableStyles(),
        });
    }
    
    addPdfFooter(doc, companyDetails);
    doc.save(`worker_report_${worker.name.replace(' ', '_')}_${year}_${month + 1}.pdf`);
}

export const generateMachineReportPDF = (
    machineId: string, workers: Worker[], attendanceData: AttendanceData, month: number, year: number, companyDetails: CompanyDetails
) => {
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF();
    const monthName = new Date(year, month).toLocaleString('default', { month: 'long' });

    addPdfHeader(doc, `Machine Performance Report - ID: ${machineId} | ${monthName} ${year}`, companyDetails);

    const machineWorkers = workers.filter(w => w.machineId === machineId);
    if (machineWorkers.length === 0) {
        doc.text("No workers are assigned to this machine.", 14, 45);
        addPdfFooter(doc, companyDetails);
        doc.save(`machine_report_${machineId}_${year}_${month + 1}.pdf`);
        return;
    }

    let totalStitches = 0, totalBonus = 0;
    const tableBody = machineWorkers.map(worker => {
        const workerAttendance = (attendanceData[worker.id] || []).filter(rec => new Date(rec.date).getFullYear() === year && new Date(rec.date).getMonth() === month);
        const workerMonthStitches = workerAttendance.reduce((sum, att) => sum + (att.stitches || 0), 0);
        const workerMonthBonus = workerAttendance.reduce((sum, att) => sum + (att.dailyBonus || 0), 0);
        totalStitches += workerMonthStitches;
        totalBonus += workerMonthBonus;
        return [worker.name, worker.rank, workerMonthStitches.toLocaleString(), `PKR ${workerMonthBonus.toFixed(2)}`];
    });

    doc.setFontSize(12); doc.setFont('helvetica', 'bold');
    doc.text('Monthly Summary', 14, 45);
    doc.line(14, 46, 60, 46);
    doc.setFontSize(10); doc.setFont('helvetica', 'normal');
    doc.text(`Total Stitches: ${totalStitches.toLocaleString()}`, 14, 55);
    doc.text(`Total Bonus Generated: PKR ${totalBonus.toFixed(2)}`, 14, 61);

    doc.autoTable({
        head: [['Worker Name', 'Rank', 'Total Stitches', 'Total Bonus (PKR)']],
        body: tableBody,
        startY: 70,
        ...getAutoTableStyles(),
    });

    addPdfFooter(doc, companyDetails);
    doc.save(`machine_report_${machineId}_${year}_${month + 1}.pdf`);
}

export const generateAllPartiesReportPDF = (
    parties: Party[], lots: Lot[], designs: Design[], payments: Payment[], companyDetails: CompanyDetails
): void => {
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF();
    
    addPdfHeader(doc, `All Parties Financial Summary`, companyDetails);

    const designMap = new Map(designs.map(d => [d.id, d.pieceRate]));
    let grandTotalBilled = 0, grandTotalPaid = 0, grandTotalBalance = 0;

    const tableRows = parties.map(party => {
        const totalBilled = lots.filter(l => l.partyId === party.id).reduce((sum, lot) => sum + (lot.quantity * (designMap.get(lot.designId) || 0)), 0);
        const totalPaid = payments.filter(p => p.partyId === party.id).reduce((sum, p) => sum + p.amount, 0);
        const currentBalance = party.openingBalance + totalBilled - totalPaid;
        grandTotalBilled += totalBilled;
        grandTotalPaid += totalPaid;
        grandTotalBalance += currentBalance;

        return [party.name, party.companyName, `PKR ${party.openingBalance.toLocaleString()}`, `PKR ${totalBilled.toLocaleString()}`, `PKR ${totalPaid.toLocaleString()}`, `PKR ${currentBalance.toLocaleString()}`];
    });

    doc.autoTable({
        head: [['Party Name', 'Company', 'Opening Balance', 'Total Billed', 'Total Paid', 'Current Balance']],
        body: tableRows,
        startY: 45,
        ...getAutoTableStyles(),
    });

    const finalY = (doc as any).lastAutoTable.finalY + 15;
    doc.setFontSize(12); doc.setFont("helvetica", "bold");
    doc.text('Grand Totals', 14, finalY);
    doc.line(14, finalY + 1, 45, finalY + 1);
    doc.setFontSize(10); doc.setFont("helvetica", "normal");
    doc.text(`Total Billed Amount (All Parties): PKR ${grandTotalBilled.toLocaleString()}`, 14, finalY + 8);
    doc.text(`Total Payments Received (All Parties): PKR ${grandTotalPaid.toLocaleString()}`, 14, finalY + 15);
    doc.setFont("helvetica", "bold");
    doc.text(`Net Market Balance Due: PKR ${grandTotalBalance.toLocaleString()}`, 14, finalY + 22);

    addPdfFooter(doc, companyDetails);
    doc.save(`all_parties_report_${new Date().toISOString().split('T')[0]}.pdf`);
};

export const generateMonthlyReceivingReportPDF = (
    payments: Payment[], parties: Party[], month: number, year: number, companyDetails: CompanyDetails
): void => {
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF();
    const monthName = new Date(year, month).toLocaleString('default', { month: 'long' });
    
    addPdfHeader(doc, `Monthly Receiving Report - ${monthName} ${year}`, companyDetails);

    const monthPayments = payments.filter(p => {
        const pDate = new Date(p.date);
        return pDate.getFullYear() === year && pDate.getMonth() === month;
    });

    if (monthPayments.length === 0) {
        doc.text(`No payments were received in ${monthName} ${year}.`, 14, 45);
        addPdfFooter(doc, companyDetails);
        doc.save(`monthly_receiving_${year}_${String(month + 1).padStart(2, '0')}.pdf`);
        return;
    }
    
    const partyMap = new Map(parties.map(p => [p.id, p.name]));
    const receivingByParty = new Map<string, number>();

    monthPayments.forEach(p => {
        const currentAmount = receivingByParty.get(p.partyId) || 0;
        receivingByParty.set(p.partyId, currentAmount + p.amount);
    });

    let grandTotal = 0;
    const tableRows = Array.from(receivingByParty.entries()).map(([partyId, totalAmount]) => {
        grandTotal += totalAmount;
        return [
            partyMap.get(partyId) || `Unknown Party (ID: ${partyId})`,
            `PKR ${totalAmount.toLocaleString()}`
        ];
    });

    doc.autoTable({
        head: [['Party Name', 'Total Amount Received']],
        body: tableRows,
        startY: 45,
        ...getAutoTableStyles(),
    });

    const finalY = (doc as any).lastAutoTable.finalY + 15;
    doc.setFontSize(12);
    doc.setFont("helvetica", "bold");
    doc.text(`Grand Total Received in ${monthName}: PKR ${grandTotal.toLocaleString()}`, 14, finalY);

    addPdfFooter(doc, companyDetails);
    doc.save(`monthly_receiving_${year}_${String(month + 1).padStart(2, '0')}.pdf`);
};

export const generateLotBillPDF = (
    lot: Lot, party: Party, design: Design, allLotsForParty: Lot[], allPaymentsForParty: Payment[], designs: Design[],
    companyDetails: CompanyDetails, bankAccounts: BankAccount[]
) => {
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF();

    const totalLotsValue = allLotsForParty.reduce((sum, l) => sum + (l.quantity * (designs.find(d => d.id === l.designId)?.pieceRate || 0)), 0);
    const totalPayments = allPaymentsForParty.reduce((sum, p) => sum + p.amount, 0);
    const currentLotAmount = lot.quantity * design.pieceRate;
    const totalBalance = party.openingBalance + totalLotsValue - totalPayments;
    const previousBalance = totalBalance - currentLotAmount;

    addPdfHeader(doc, 'Lot Bill / Invoice', companyDetails);
    
    doc.setFontSize(10); doc.setFont('helvetica', 'normal');
    doc.text(`Bill To:`, 14, 45);
    doc.setFont('helvetica', 'bold');
    doc.text(party.name, 14, 51);
    doc.setFont('helvetica', 'normal');
    doc.text(party.companyName, 14, 57);
    doc.text(`Contact: ${party.contactPerson} (${party.mobile})`, 14, 63);

    doc.text(`Lot Number:`, 130, 45);
    doc.setFont('helvetica', 'bold');
    doc.text(lot.lotNumber, 155, 45);
    doc.setFont('helvetica', 'normal');
    doc.text(`Date:`, 130, 51);
    doc.setFont('helvetica', 'bold');
    doc.text(new Date(lot.date).toLocaleDateString(), 155, 51);

    if (design.photo) {
        try { doc.addImage(design.photo, 'JPEG', 150, 85, 40, 40); } catch (e) { console.error(e); }
    }
    
    doc.autoTable({
        head: [['Design No.', 'Quantity', 'Piece Rate', 'Total Amount']],
        body: [[design.designNumber, lot.quantity.toLocaleString(), `PKR ${design.pieceRate.toFixed(2)}`, `PKR ${currentLotAmount.toFixed(2)}`]],
        startY: 85,
        theme: 'grid',
        ...getAutoTableStyles(),
        headStyles: { ...getAutoTableStyles().headStyles, fillColor: [80, 80, 80] },
    });

    const finalY = (doc as any).lastAutoTable.finalY;
    const summaryX = 130, valueX = 196;
    doc.setFontSize(10);
    doc.setFont('helvetica', 'normal');
    doc.text('Previous Balance:', summaryX, finalY + 15);
    doc.text(`PKR ${previousBalance.toFixed(2)}`, valueX, finalY + 15, { align: 'right' });
    doc.text('Current Bill:', summaryX, finalY + 22);
    doc.text(`PKR ${currentLotAmount.toFixed(2)}`, valueX, finalY + 22, { align: 'right' });
    doc.line(summaryX, finalY + 25, valueX, finalY + 25);
    doc.setFontSize(12);
    doc.setFont('helvetica', 'bold');
    doc.text('Total Amount Due:', summaryX, finalY + 32);
    doc.text(`PKR ${totalBalance.toFixed(2)}`, valueX, finalY + 32, { align: 'right' });

    // Add Bank Account Details if available
    if (bankAccounts && bankAccounts.length > 0) {
        const firstAccount = bankAccounts[0];
        doc.setFontSize(10);
        doc.setFont('helvetica', 'bold');
        doc.text('Bank Details for Payment:', 14, finalY + 15);
        doc.setFont('helvetica', 'normal');
        doc.text(`Bank: ${firstAccount.bankName}`, 14, finalY + 21);
        doc.text(`Title: ${firstAccount.accountTitle}`, 14, finalY + 27);
        doc.text(`A/C No: ${firstAccount.accountNumber}`, 14, finalY + 33);
    }


    addPdfFooter(doc, companyDetails);
    doc.save(`lot_bill_${party.name.replace(' ', '_')}_${lot.lotNumber}.pdf`);
};