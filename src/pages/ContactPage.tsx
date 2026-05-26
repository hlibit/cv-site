import AnimatedDiv from "../components/AnimatedDiv";
import { typedEntries } from "../utils/typedKeys";
import { CONTACTS_DATA } from "../data/data";
import ContactItem from "../components/ContactItem";
import OutletContainer from "../components/OutletContainer";

const ContactPage = () => {
  const items = typedEntries(CONTACTS_DATA);
  return (
    <OutletContainer className="my-auto max-w-[1000px]">
      <div className="mx-auto block space-y-10 lg:mx-0 lg:flex lg:w-full lg:flex-row lg:flex-wrap lg:justify-between lg:gap-4 lg:space-y-0">
        {items.map(([key, item]) => {
          return (
            <AnimatedDiv key={key} delay={0.5}>
              <ContactItem {...item} />
            </AnimatedDiv>
          );
        })}
      </div>
    </OutletContainer>
  );
};

export default ContactPage;
