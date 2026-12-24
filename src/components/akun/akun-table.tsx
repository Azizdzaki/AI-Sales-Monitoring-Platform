import type { User } from "@prisma/client";
import { ROLE_LABEL, REGIONAL_LABEL, WITEL_LABEL } from "@/lib/enum-labels";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { EditAkunDialog } from "@/components/akun/edit-akun-dialog";

const ROLE_VARIANT: Record<string, "default" | "secondary" | "outline"> = {
  MANAGEMENT: "default",
  AM: "secondary",
  PRESALES: "outline",
};

function formatDate(d: Date) {
  return d.toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" });
}

export function AkunTable({
  users,
  currentUserId,
}: {
  users: User[];
  currentUserId: string;
}) {
  return (
    <div className="rounded-lg border border-border bg-card">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Nama</TableHead>
            <TableHead>Email</TableHead>
            <TableHead>Telepon</TableHead>
            <TableHead>Role</TableHead>
            <TableHead>Regional</TableHead>
            <TableHead>Witel</TableHead>
            <TableHead>Bergabung Sejak</TableHead>
            <TableHead className="text-center">Aksi</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {users.map((u) => (
            <TableRow key={u.id}>
              <TableCell className="font-medium text-foreground">
                {u.name}
                {u.id === currentUserId && (
                  <span className="ml-2 text-xs text-muted-foreground">(Anda)</span>
                )}
              </TableCell>
              <TableCell className="text-sm text-muted-foreground">{u.email}</TableCell>
              <TableCell className="text-sm text-muted-foreground">{u.phone ?? "—"}</TableCell>
              <TableCell>
                <Badge variant={ROLE_VARIANT[u.role]}>{ROLE_LABEL[u.role]}</Badge>
              </TableCell>
              <TableCell className="text-sm text-muted-foreground">
                {u.regional ? REGIONAL_LABEL[u.regional] : "—"}
              </TableCell>
              <TableCell className="text-sm text-muted-foreground">
                {u.witel ? WITEL_LABEL[u.witel] : "—"}
              </TableCell>
              <TableCell className="whitespace-nowrap text-sm text-muted-foreground">
                {formatDate(u.createdAt)}
              </TableCell>
              <TableCell className="text-center">
                <EditAkunDialog user={u} />
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
