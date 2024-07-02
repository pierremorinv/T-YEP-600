import { StarIcon } from "lucide-react";
import { RatingGroup } from "@ark-ui/react";

export const Star = () => (
  <RatingGroup.Root count={5} defaultValue={0} className="stars">
    <RatingGroup.Control>
      <RatingGroup.Context>
        {({ items }) =>
          items.map((item) => (
            <RatingGroup.Item key={item} index={item}>
              <RatingGroup.ItemContext>
                {({ highlighted }) =>
                  highlighted ? <StarIcon fill="current" /> : <StarIcon />
                }
              </RatingGroup.ItemContext>
            </RatingGroup.Item>
          ))
        }
      </RatingGroup.Context>
      <RatingGroup.HiddenInput />
    </RatingGroup.Control>
  </RatingGroup.Root>
);
