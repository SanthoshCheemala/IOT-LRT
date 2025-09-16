
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';

const page = () => {
  return (
    <div className="min-h-screen bg-gray-100">
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-8 text-center">Welcome to the Library Resource Tracking System</h1>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
          <Card className="p-6">
            <h2 className="text-2xl font-semibold mb-4">Quick Check-out</h2>
            <Input placeholder="Enter book ID" className="mb-4" />
            <Button className="w-full">Check-out Book</Button>
          </Card>
          <Card className="p-6">
            <h2 className="text-2xl font-semibold mb-4">Return Book</h2>
            <Input placeholder="Enter book ID" className="mb-4" />
            <Button className="w-full">Return Book</Button>
          </Card>
          <Card className="p-6">
            <h2 className="text-2xl font-semibold mb-4">Library Stats</h2>
            <p className="mb-2">Total Books: 10,000</p>
            <p className="mb-2">Books Checked Out: 250</p>
            <p>Overdue Books: 15</p>
          </Card>
        </div>
      </main>
    </div>
  );
}

export default page;