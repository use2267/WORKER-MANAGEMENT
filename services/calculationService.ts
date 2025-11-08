
import { Worker, AttendanceRecord, Advance, AttendanceData, AdvancesData } from '../types';
import { 
    STITCH_THRESHOLD_1,
    STITCH_THRESHOLD_2,
    BASE_BONUS,
    BONUS_RATE_TIER_1,
    BONUS_RATE_TIER_2
} from '../constants';

export const calculateDailyBonus = (stitches: number): number => {
    if (stitches < STITCH_THRESHOLD_1) {
        return 0; // Bonus is zero if stitches are less than 300,000
    }

    if (stitches === STITCH_THRESHOLD_1) {
        return BASE_BONUS; // Bonus is 100 if stitches are exactly 300,000
    }

    if (stitches <= STITCH_THRESHOLD_2) {
        // Bonus = 100 + PKR 2 for every 1,000 stitches above 300,000
        const bonusableStitches = stitches - STITCH_THRESHOLD_1;
        return BASE_BONUS + (Math.floor(bonusableStitches / 1000) * BONUS_RATE_TIER_1);
    }
    
    // stitches > 550,000
    // Bonus = 100 + (250,000 / 1000 * 2) + PKR 6 for every 1,000 stitches above 550,000
    const tier1Stitches = STITCH_THRESHOLD_2 - STITCH_THRESHOLD_1;
    const tier1Bonus = Math.floor(tier1Stitches / 1000) * BONUS_RATE_TIER_1;
    
    const tier2BonusableStitches = stitches - STITCH_THRESHOLD_2;
    const tier2Bonus = Math.floor(tier2BonusableStitches / 1000) * BONUS_RATE_TIER_2;
    
    return BASE_BONUS + tier1Bonus + tier2Bonus;
};

export const calculateMonthSalary = (
    worker: Worker,
    month: number, // 0-11
    year: number,
    allWorkerAttendance: AttendanceRecord[],
    allWorkerAdvances: Advance[]
) => {
    const totalDaysInMonth = new Date(year, month + 1, 0).getDate();
    // Daily salary is consistently calculated based on a 30-day month.
    const dailySalary = worker.salary > 0 ? worker.salary / 30 : 0;

    let presentDays = 0;
    let sundaysWorked = 0;
    let totalBonus = 0;
    let baseSalaryPayable = 0;

    const monthAttendance = allWorkerAttendance.filter(rec => {
        // Parse date parts to avoid timezone issues with month/year filtering
        const dateParts = rec.date.split('-').map(part => parseInt(part, 10));
        const recYear = dateParts[0];
        const recMonth = dateParts[1] - 1; // Month is 0-indexed
        return recYear === year && recMonth === month;
    });

    // Loop through attendance records for the month to calculate earned salary based on an additive model
    monthAttendance.forEach(record => {
        if (record.status === 'Present') {
            presentDays++;
            totalBonus += record.dailyBonus || 0;
            
            // To reliably get the day of the week, parse the date string parts to create a local date.
            // new Date('YYYY-MM-DD') is parsed as UTC, which can lead to incorrect .getDay() in some timezones.
            const dateParts = record.date.split('-').map(part => parseInt(part, 10));
            const recordDate = new Date(dateParts[0], dateParts[1] - 1, dateParts[2]);
            const isSunday = recordDate.getDay() === 0;

            if (isSunday) {
                sundaysWorked++;
                // Sunday overtime is paid at 2.5x the daily rate.
                baseSalaryPayable += dailySalary * 2.5;
            } else {
                // Regular workday is paid at 1x the daily rate.
                baseSalaryPayable += dailySalary;
            }
        }
    });
    
    // Absent days are total days minus present days. No deductions are needed in this additive model.
    const absentDays = totalDaysInMonth - presentDays;

    const totalAdvances = allWorkerAdvances
        .filter(adv => {
            const dateParts = adv.date.split('-').map(part => parseInt(part, 10));
            const advYear = dateParts[0];
            const advMonth = dateParts[1] - 1;
            return advYear === year && advMonth === month;
        })
        .reduce((sum, adv) => sum + adv.amount, 0);

    const netPayable = baseSalaryPayable + totalBonus - totalAdvances;

    return {
        totalDays: totalDaysInMonth,
        presentDays,
        absentDays,
        sundaysWorked,
        baseSalaryPayable,
        totalBonus,
        totalAdvances,
        netPayable,
    };
};

export const getFactoryAnalysisForLastNMonths = (
    workers: Worker[],
    attendanceData: AttendanceData,
    advancesData: AdvancesData,
    numMonths: number
): { name: string; salary: number; bonus: number; presentDays: number }[] => {
    const analysisData = [];
    const today = new Date();
    const activeWorkers = workers.filter(w => !w.archived);

    for (let i = numMonths - 1; i >= 0; i--) {
        const date = new Date(today.getFullYear(), today.getMonth() - i, 1);
        const year = date.getFullYear();
        const month = date.getMonth();
        const monthName = date.toLocaleString('default', { month: 'short' });

        let totalSalaryPaid = 0;
        let totalBonusPaid = 0;
        let totalPresentDays = 0;

        activeWorkers.forEach(worker => {
            const workerAttendance = attendanceData[worker.id] || [];
            const workerAdvances = advancesData[worker.id] || [];
            const salaryDetails = calculateMonthSalary(worker, month, year, workerAttendance, workerAdvances);
            
            totalSalaryPaid += salaryDetails.baseSalaryPayable;
            totalBonusPaid += salaryDetails.totalBonus;
            totalPresentDays += salaryDetails.presentDays;
        });

        analysisData.push({
            name: `${monthName} ${year.toString().slice(-2)}`,
            salary: Math.round(totalSalaryPaid),
            bonus: Math.round(totalBonusPaid),
            presentDays: totalPresentDays,
        });
    }

    return analysisData;
};
