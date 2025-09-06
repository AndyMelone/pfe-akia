"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { motion } from "framer-motion";
import { ArrowLeft, Info, Ruler } from "lucide-react";
import { useRouter } from "next/navigation";

type BraMeasurement = {
  size: string;
  chest: string;
  underBust: string;
};

type UnderwearMeasurement = {
  size: string;
  hips: string;
};

type NightwearMeasurement = {
  size: string;
  chest: string;
  waist: string;
  hips: string;
};

type SizeGuide = {
  category: string;
  description: string;
  headers: string[];
  measurements:
    | BraMeasurement[]
    | UnderwearMeasurement[]
    | NightwearMeasurement[];
};

export default function SizeGuidePage() {
  const router = useRouter();

  const sizeGuides: SizeGuide[] = [
    {
      category: "Soutiens-gorge",
      description: "Comment mesurer votre tour de poitrine et de dos",
      measurements: [
        { size: "85A", chest: "77-82", underBust: "73-77" },
        { size: "85B", chest: "82-87", underBust: "73-77" },
        { size: "85C", chest: "87-92", underBust: "73-77" },
        { size: "90A", chest: "82-87", underBust: "78-82" },
        { size: "90B", chest: "87-92", underBust: "78-82" },
        { size: "90C", chest: "92-97", underBust: "78-82" },
        { size: "95A", chest: "87-92", underBust: "83-87" },
        { size: "95B", chest: "92-97", underBust: "83-87" },
        { size: "95C", chest: "97-102", underBust: "83-87" },
      ] as BraMeasurement[],
      headers: ["Taille", "Tour de poitrine (cm)", "Tour de dos (cm)"],
    },
    {
      category: "Culottes & Strings",
      description: "Mesures pour le tour de hanches",
      measurements: [
        { size: "XS", hips: "82-86" },
        { size: "S", hips: "86-90" },
        { size: "M", hips: "90-94" },
        { size: "L", hips: "94-98" },
        { size: "XL", hips: "98-102" },
        { size: "XXL", hips: "102-106" },
      ] as UnderwearMeasurement[],
      headers: ["Taille", "Tour de hanches (cm)"],
    },
    {
      category: "Nuisettes & Pyjamas",
      description: "Tailles pour les vêtements de nuit",
      measurements: [
        { size: "XS", chest: "78-82", waist: "60-64", hips: "82-86" },
        { size: "S", chest: "82-86", waist: "64-68", hips: "86-90" },
        { size: "M", chest: "86-90", waist: "68-72", hips: "90-94" },
        { size: "L", chest: "90-94", waist: "72-76", hips: "94-98" },
        { size: "XL", chest: "94-98", waist: "76-80", hips: "98-102" },
      ] as NightwearMeasurement[],
      headers: [
        "Taille",
        "Tour de poitrine (cm)",
        "Tour de taille (cm)",
        "Tour de hanches (cm)",
      ],
    },
  ];

  const measurementTips = [
    {
      title: "Comment bien mesurer",
      tips: [
        "Portez votre soutien-gorge habituel pour mesurer",
        "Utilisez un mètre ruban souple",
        "Mesurez sur la peau ou sur des sous-vêtements fins",
        "Tenez-vous droite et respirez normalement",
        "Demandez de l'aide pour plus de précision",
      ],
    },
    {
      title: "Points de mesure",
      tips: [
        "Tour de poitrine: au niveau de la pointe des seins",
        "Tour de dos: juste sous la poitrine, bien horizontal",
        "Tour de taille: à l'endroit le plus fin",
        "Tour de hanches: à l'endroit le plus fort",
      ],
    },
  ];

  const isBraMeasurement = (
    measurement: any
  ): measurement is BraMeasurement => {
    return "chest" in measurement && "underBust" in measurement;
  };

  const isUnderwearMeasurement = (
    measurement: any
  ): measurement is UnderwearMeasurement => {
    return "hips" in measurement && !("chest" in measurement);
  };

  const isNightwearMeasurement = (
    measurement: any
  ): measurement is NightwearMeasurement => {
    return (
      "chest" in measurement && "waist" in measurement && "hips" in measurement
    );
  };

  return (
    <div className="dark:from-gray-900 dark:to-gray-800">
      <div className="container mx-auto px-4 py-16 max-w-6xl">
        <div className="flex items-center gap-4 mb-8">
          <Button
            variant="ghost"
            onClick={() => router.back()}
            className="flex items-center gap-2"
          >
            <ArrowLeft className="h-4 w-4" />
            Retour
          </Button>
        </div>

        {/* Conseils de mesure */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          {measurementTips.map((section, index) => (
            <motion.div
              key={section.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className="h-full shadow-lg border-0">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Ruler className="h-5 w-5 text-rose-500" />
                    {section.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {section.tips.map((tip, tipIndex) => (
                      <li key={tipIndex} className="flex items-start gap-2">
                        <div className="w-2 h-2 bg-rose-500 rounded-full mt-2 flex-shrink-0" />
                        <span className="text-sm text-gray-600 dark:text-gray-300">
                          {tip}
                        </span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        <div className="space-y-8">
          {sizeGuides.map((guide, index) => (
            <motion.div
              key={guide.category}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 + index * 0.1 }}
            >
              <Card className="shadow-lg border-0">
                <CardHeader>
                  <CardTitle className="text-2xl text-center text-rose-600">
                    {guide.category}
                  </CardTitle>
                  <p className="text-center text-gray-600 dark:text-gray-300">
                    {guide.description}
                  </p>
                </CardHeader>
                <CardContent>
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead>
                        <tr className="border-b border-rose-200">
                          {guide.headers.map((header, headerIndex) => (
                            <th
                              key={headerIndex}
                              className="text-left py-3 px-4 font-semibold text-rose-600"
                            >
                              {header}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {guide.measurements.map(
                          (measurement, measurementIndex) => (
                            <tr
                              key={measurementIndex}
                              className="border-b border-gray-100 hover:bg-rose-50 dark:hover:bg-gray-700 transition-colors"
                            >
                              <td className="py-3 px-4 font-medium">
                                {measurement.size}
                              </td>
                              {isBraMeasurement(measurement) && (
                                <>
                                  <td className="py-3 px-4">
                                    {measurement.chest}
                                  </td>
                                  <td className="py-3 px-4">
                                    {measurement.underBust}
                                  </td>
                                </>
                              )}
                              {isUnderwearMeasurement(measurement) && (
                                <td className="py-3 px-4">
                                  {measurement.hips}
                                </td>
                              )}
                              {isNightwearMeasurement(measurement) && (
                                <>
                                  <td className="py-3 px-4">
                                    {measurement.chest}
                                  </td>
                                  <td className="py-3 px-4">
                                    {measurement.waist}
                                  </td>
                                  <td className="py-3 px-4">
                                    {measurement.hips}
                                  </td>
                                </>
                              )}
                            </tr>
                          )
                        )}
                      </tbody>
                    </table>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="text-center mt-12"
        >
          <Card className="shadow-lg border-0 bg-gradient-to-r from-rose-50 to-pink-50 dark:from-gray-800 dark:to-gray-700">
            <CardContent className="p-8">
              <Info className="h-8 w-8 text-rose-500 mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-4 text-rose-600">
                Besoin d&apos;aide pour choisir votre taille ?
              </h3>
              <p className="text-gray-600 dark:text-gray-300 mb-6 max-w-2xl mx-auto">
                Notre équipe est là pour vous conseiller. N&apos;hésitez pas à
                nous contacter pour un conseil personnalisé ou si vous avez des
                questions sur nos tailles.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button
                  onClick={() => router.push("/contact")}
                  className="bg-gradient-to-r from-rose-500 to-pink-500 hover:from-rose-600 hover:to-pink-600"
                >
                  Nous contacter
                </Button>
                <Button
                  onClick={() => router.push("/collection")}
                  variant="outline"
                  className="border-rose-500 text-rose-500 hover:bg-rose-50"
                >
                  Voir nos collections
                </Button>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
