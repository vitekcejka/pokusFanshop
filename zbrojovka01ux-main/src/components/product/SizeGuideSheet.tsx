import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
} from '@/components/ui/sheet';

interface SizeGuideSheetProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const SizeGuideSheet = ({ open, onOpenChange }: SizeGuideSheetProps) => {
  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent side="right" className="w-[40%] sm:max-w-[40%]">
        <SheetHeader>
          <SheetTitle>Tabulka velikostí</SheetTitle>
          <SheetDescription>
            Porovnejte své míry s naší tabulkou velikostí
          </SheetDescription>
        </SheetHeader>
      </SheetContent>
    </Sheet>
  );
};

export default SizeGuideSheet;
