import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";

// Mock user data
const users = [
  { id: 'usr_1', name: 'Alice Johnson', email: 'alice@example.com', plan: 'Unlimited Access', signedUp: '2024-05-01' },
  { id: 'usr_2', name: 'Bob Williams', email: 'bob@example.com', plan: 'Free', signedUp: '2024-05-03' },
  { id: 'usr_3', name: 'Charlie Brown', email: 'charlie@example.com', plan: 'Free', signedUp: '2024-05-05' },
  { id: 'usr_4', name: 'Diana Miller', email: 'diana@example.com', plan: 'Unlimited Access', signedUp: '2024-05-10' },
  { id: 'usr_5', name: 'Ethan Davis', email: 'ethan@example.com', plan: 'Free', signedUp: '2024-05-12' },
];

export default function AdminUsersPage() {
  return (
    <div className="p-4 sm:p-6 lg:p-8">
      <Card>
        <CardHeader>
          <CardTitle>Registered Users</CardTitle>
          <CardDescription>A list of all users who have signed up.</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Name</TableHead>
                <TableHead>Email</TableHead>
                <TableHead>Subscription Plan</TableHead>
                <TableHead>Sign-up Date</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {users.map((user) => (
                <TableRow key={user.id}>
                  <TableCell className="font-medium">{user.name}</TableCell>
                  <TableCell>{user.email}</TableCell>
                  <TableCell>
                    <Badge variant={user.plan === 'Unlimited Access' ? 'default' : 'secondary'}>
                      {user.plan}
                    </Badge>
                  </TableCell>
                  <TableCell>{user.signedUp}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
