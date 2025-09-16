
import cron from 'node-cron';
import BorrowRecord from '../models/borrowRecord.model';
import { sendOverdueNotification } from '../services/email.service';

export const startOverdueScheduler = () => {
  cron.schedule('0 0 * * *', async () => {
    try {
      const overdueRecords = await BorrowRecord.find({
        status: 'borrowed',
        dueDate: { $lt: new Date() }
      }).populate('userId').populate('bookId');

      for (const record of overdueRecords) {
        const user = record.userId as any;
        const book = record.bookId as any;

        record.status = 'overdue';
        await record.save();

        await sendOverdueNotification(user.email, book.title, record.dueDate);
      }
    } catch (error) {
      console.error('Overdue scheduler error:', error);
    }
  });
};