"use client";

import GetCrumbs from "@/components/NavigationCrumb";
import SimpleContent from "@/components/SimpleCon";
import { Card, Button, Row, Col, Image } from "antd";
import { DoubleRightOutlined } from "@ant-design/icons";

export default function ShadarkaiContent() {
  return (
    <section>
      <GetCrumbs path={"Teothe,Species,Shadar-kai"} />
      <Card variant="outlined" className="w-full">
        <Row justify="space-between">
          <Col xs={24} sm={24} md={12} lg={6} xl={6} xxl={6} className="pr-4">
            <Image
              src={"/Species/shadar-kai.png"}
              alt={"A shadow-touched elf with pale features and dark clothing."}
              rootClassName="w-full"
            />
          </Col>
          <Col xs={24} sm={24} md={12} lg={18} xl={18} xxl={18} className="p-4 h-[60vh] overflow-y-scroll no-scrollbar">
            <SimpleContent
              contentProps={{
                title: "The Shadar-kai",
                text: [
                  "Shadar-kai are elves whose nature has been profoundly influenced by shadow and death. Their appearance is often pale or muted, with an austere quality that distinguishes them from other elves. Some have dark markings or unusual eyes, while others appear almost drained of colour. They retain elven features, but their supernatural heritage has altered their bodies and traditions.",
                  "Their history is associated with a powerful shadow influence that changed their relationship with life and mortality. This heritage is reflected in their abilities and in cultural traditions centred on endurance, memory, and the boundary between life and death. The specific form of their society differs between communities.",
                ],
              }}
            />
            <SimpleContent
              contentProps={{
                title: "Appearance and Shadow Influence",
                level: 2,
                text: [
                  "Shadar-kai are usually slender and recognisably elven, with pointed ears and refined features. Their colouring can be pale, grey, or desaturated, and their appearance may carry dark or shadowed details. The outward signs of their heritage vary, but their connection to shadow is a defining part of their nature.",
                  "Their supernatural abilities include movement through shadow and sudden displacement over short distances. They can also show unusual resilience to harm, reflecting their connection to death and the shadowed aspects of existence. These abilities are part of their heritage rather than the result of one shared profession or formal order.",
                ],
              }}
            />
            <SimpleContent
              contentProps={{
                title: "History and Society",
                level: 2,
                text: [
                  "Shadar-kai communities often value endurance and maintain traditions connected with memory, mortality, and ritual. Their social organisation and leadership vary, and their shared ancestry links them with other elves despite the significant changes brought by their shadow heritage.",
                  "Their history and appearance distinguish them from other elven peoples, while their communities retain varied local customs. Their common elements are elven ancestry, a profound association with shadow, and traditions shaped by the experience of mortality and the supernatural forces that have altered their people.",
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
