

import { Button } from "@/components/ui/button";
import WorkersTable from "./_components/workers-table";
import WorkerForm from "./_components/add-worker";

import { UserPlus } from "lucide-react";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

export default async function Home() {

  return (
    <div className="flex flex-col gap-4 w-full mx-auto p-4 md:p-24">
      <h1 className="text-2xl font-bold">Employees</h1>
      <hr />

      <div className="flex justify-end">
        <Dialog>
          <DialogTrigger asChild>
            <Button>
              Add Worker <UserPlus className="size-4" />
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Add Worker</DialogTitle>
              <DialogDescription>
                Add a new worker to the database.
              </DialogDescription>

              <WorkerForm />
            </DialogHeader>
          </DialogContent>
        </Dialog>
      </div>

      <WorkersTable />
    </div>
  );
}