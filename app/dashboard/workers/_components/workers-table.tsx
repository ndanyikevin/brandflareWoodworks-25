import { getWorkers } from "../actions";

import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Pencil } from "lucide-react";
import DeleteWorkerButton from "./delete-worker-button";
import WorkerForm from "./add-worker";

export default async function WorkersTable() {
  const workers = await getWorkers();

  return (
    <Table>
      <TableCaption>A list users.</TableCaption>
      <TableHeader>
        <TableRow>
          <TableHead className="w-[200px]">Name</TableHead>
          <TableHead>Phone Number</TableHead>
          <TableHead>Salary</TableHead>
          <TableHead className="text-right">Actions</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {workers.map((worker) => (
          <TableRow key={worker.id}>
            <TableCell className="font-medium">{worker.name}</TableCell>
            <TableCell>{worker.phone}</TableCell>
            <TableCell>{worker.salary}</TableCell>
            <TableCell className="text-right">
              <Dialog>
                <DialogTrigger asChild>
                  <Button variant="ghost">
                    <Pencil className="size-4" />
                  </Button>
                </DialogTrigger>

                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>Edit Worker</DialogTitle>
                    <WorkerForm worker={worker} />
                  </DialogHeader>
                </DialogContent>
              </Dialog>

              <DeleteWorkerButton workerId={worker.id} />
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}