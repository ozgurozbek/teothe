"use client";

import GetCrumbs from "@/components/NavigationCrumb";
import SimpleContent from "@/components/SimpleCon";
import { Card, Button, Row, Col, Image } from "antd";
import { DoubleRightOutlined } from "@ant-design/icons";

export default function VerdanContent() {
  return (
    <section>
      <GetCrumbs path={"Teothe,Species,Verdan"} />
      <Card variant="outlined" className="w-full">
        <Row justify="space-between">
          <Col xs={24} sm={24} md={12} lg={6} xl={6} xxl={6} className="pr-4">
            <Image
              src={"/Species/verdan.png"}
              alt={"A green-skinned humanoid with large ears and unusual features."}
              rootClassName="w-full"
            />
          </Col>
          <Col xs={24} sm={24} md={12} lg={18} xl={18} xxl={18} className="p-4 h-[60vh] overflow-y-scroll no-scrollbar">
            <SimpleContent
              contentProps={{
                title: "The Verdan",
                text: [
                  "Verdan are a people descended from goblinoids whose bodies were changed by a powerful magical event. Their skin is commonly green, their ears unusually large, and their physical development differs from that of other humanoids. They are known for changing significantly in size and proportions as they mature.",
                  "The transformation that created the verdan affected both body and mind. Their ancestry connects them with goblins and hobgoblins, but their altered physiology and innate telepathic abilities distinguish them as a separate people. Their early history is closely tied to the sudden change that brought the lineage into being.",
                ],
              }}
            />
            <SimpleContent
              contentProps={{
                title: "Growth and Physiology",
                level: 2,
                text: [
                  "Verdan undergo marked physical development as they mature. Their height and proportions can change substantially during adolescence, so their later appearance may differ greatly from their earlier form. Their green skin and large ears are recurring features, although other details of their appearance vary.",
                  "Their minds are also affected by their unusual origin. Verdan possess telepathic abilities that allow them to communicate without ordinary speech. This mental contact is an innate part of their heritage and provides a distinctive means of exchanging thoughts with others.",
                ],
              }}
            />
            <SimpleContent
              contentProps={{
                title: "Origins and Community",
                level: 2,
                text: [
                  "Verdan communities developed after the transformation that separated them from their goblinoid ancestors. Their shared emergence and unusual physical development have influenced their collective history, while later communities have formed their own social relationships and traditions.",
                  "Their early history is more clearly established than any universal political or cultural system. Verdan share goblinoid ancestry, green colouring, unusual growth, and telepathic communication, but their occupations, beliefs, and forms of community vary. These features distinguish them without prescribing a uniform society or temperament.",
                ],
              }}
            />
          </Col>
        </Row>
        <Button href="/species">
          <span>
            See All Species <DoubleRightOutlined />
          </span>
        </Button>
      </Card>
    </section>
  );
}
