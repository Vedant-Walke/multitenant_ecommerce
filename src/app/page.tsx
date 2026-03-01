import {Button} from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import {Textarea} from "@/components/ui/textarea";
import { Progress } from "@/components/ui/progress";
export default function Home() {
  return (
  <div className="p-4">
    <div className="flex flex-col gap-y-4">
      <div>
        <Button variant="elevated">
          i am Button
        </Button>
      </div>
      <div>
        <input placeholder="i am input" />
      </div>
      <div>
        <Progress value={70}></Progress>
      </div>
      <div>
        <textarea value={"i am a textarea"} />      </div>
      <div>
        <Checkbox />
      </div>
    </div>
  </div>
  );
};
