import {
  DesignProject,
  Estate,
  UnitType,
  PlacedFurniture,
  DesignStyle,
} from "@/types";
import { getFurnitureById } from "@/data/furniture";
import { formatDimension, sqFtFromMm } from "@/lib/utils";

export interface ExportData {
  project: DesignProject;
  estate: Estate;
  unitType: UnitType;
  style: DesignStyle;
}

function downloadBlob(content: Blob, filename: string) {
  const url = URL.createObjectURL(content);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

export function exportDesignJSON(data: ExportData) {
  const payload = {
    app: "居設計 HK Home Planner",
    version: "1.0",
    exportedAt: new Date().toISOString(),
    estate: {
      name: data.estate.name,
      district: data.estate.district,
      housingType: data.estate.housingType,
      developer: data.estate.developer,
    },
    unit: {
      name: data.unitType.name,
      saleableArea: data.unitType.saleableArea,
      grossArea: data.unitType.grossArea,
      bedrooms: data.unitType.bedrooms,
    },
    style: {
      name: data.style.name,
      description: data.style.description,
    },
    rooms: data.unitType.rooms.map((r) => ({
      name: r.name,
      width: r.width,
      height: r.height,
      widthDisplay: formatDimension(r.width),
      heightDisplay: formatDimension(r.height),
      areaSqFt: sqFtFromMm(r.width, r.height),
    })),
    furniture: data.project.placedFurniture.map((p) => {
      const item = getFurnitureById(p.furnitureId);
      const room = data.unitType.rooms.find((r) => r.id === p.roomId);
      return {
        name: item?.name || p.furnitureId,
        room: room?.name || p.roomId,
        position: { x: p.x, y: p.y },
        rotation: p.rotation,
        dimensions: item
          ? `${formatDimension(item.width)} × ${formatDimension(item.height)}`
          : "",
      };
    }),
    notes: data.project.notes || "",
  };

  const blob = new Blob([JSON.stringify(payload, null, 2)], {
    type: "application/json",
  });
  downloadBlob(
    blob,
    `居設計-${data.estate.name}-${data.unitType.name}.json`
  );
}

export function exportDesignBrief(data: ExportData) {
  const lines: string[] = [
    "═══════════════════════════════════════",
    "       居設計 HK Home Planner",
    "       家居設計方案 · 裝修參考文件",
    "═══════════════════════════════════════",
    "",
    `匯出日期：${new Date().toLocaleDateString("zh-HK", { year: "numeric", month: "long", day: "numeric" })}`,
    "",
    "── 物業資料 ──",
    `屋苑：${data.estate.name} (${data.estate.nameEn})`,
    `地區：${data.estate.district}`,
    `類型：${data.estate.housingType}`,
    `發展商：${data.estate.developer}`,
    "",
    "── 單位資料 ──",
    `單位：${data.unitType.name}`,
    `實用面積：${data.unitType.saleableArea} 呎`,
    `建築面積：${data.unitType.grossArea} 呎`,
    `間隔：${data.unitType.bedrooms} 房`,
    "",
    "── 設計風格 ──",
    `風格：${data.style.name} (${data.style.nameEn})`,
    `描述：${data.style.description}`,
    "",
    "── 房間尺寸 ──",
  ];

  data.unitType.rooms.forEach((room) => {
    lines.push(
      `  ${room.name}：${formatDimension(room.width)} × ${formatDimension(room.height)}（約 ${sqFtFromMm(room.width, room.height)} 呎）`
    );
  });

  lines.push("", "── 家具配置 ──");

  if (data.project.placedFurniture.length === 0) {
    lines.push("  （尚未配置家具）");
  } else {
    data.project.placedFurniture.forEach((p, i) => {
      const item = getFurnitureById(p.furnitureId);
      const room = data.unitType.rooms.find((r) => r.id === p.roomId);
      lines.push(
        `  ${i + 1}. ${item?.name || "未知"} → ${room?.name || "未知房間"}`
      );
      if (item) {
        lines.push(
          `     尺寸：${formatDimension(item.width)} × ${formatDimension(item.height)}`
        );
      }
      lines.push(
        `     位置：X=${(p.x / 1000).toFixed(2)}m, Y=${(p.y / 1000).toFixed(2)}m, 旋轉=${p.rotation}°`
      );
    });
  }

  if (data.project.notes) {
    lines.push("", "── 備註 ──", data.project.notes);
  }

  lines.push(
    "",
    "── 免責聲明 ──",
    "本方案由居設計 App 生成，僅供參考。",
    "實際裝修請以現場量度及專業設計師意見為準。",
    "",
    "═══════════════════════════════════════"
  );

  const blob = new Blob([lines.join("\n")], {
    type: "text/plain;charset=utf-8",
  });
  downloadBlob(
    blob,
    `居設計方案-${data.estate.name}-${data.unitType.name}.txt`
  );
}

export function exportFloorPlanSVG(
  svgElement: SVGSVGElement,
  filename: string
) {
  const clone = svgElement.cloneNode(true) as SVGSVGElement;
  clone.setAttribute("xmlns", "http://www.w3.org/2000/svg");

  const serializer = new XMLSerializer();
  const svgString = serializer.serializeToString(clone);
  const blob = new Blob([svgString], { type: "image/svg+xml" });
  downloadBlob(blob, filename);
}

export function exportFloorPlanPNG(
  svgElement: SVGSVGElement,
  filename: string
) {
  const clone = svgElement.cloneNode(true) as SVGSVGElement;
  clone.setAttribute("xmlns", "http://www.w3.org/2000/svg");

  const serializer = new XMLSerializer();
  const svgString = serializer.serializeToString(clone);
  const canvas = document.createElement("canvas");
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const img = new Image();
  const svgBlob = new Blob([svgString], { type: "image/svg+xml;charset=utf-8" });
  const url = URL.createObjectURL(svgBlob);

  img.onload = () => {
    canvas.width = img.width * 2;
    canvas.height = img.height * 2;
    ctx.fillStyle = "#FAFAF9";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(img, 0, 0, canvas.width, canvas.height);

    canvas.toBlob((blob) => {
      if (blob) downloadBlob(blob, filename);
      URL.revokeObjectURL(url);
    }, "image/png");
  };

  img.src = url;
}

export async function shareDesign(data: ExportData) {
  const summary = [
    `🏠 ${data.estate.name} · ${data.unitType.name}`,
    `🎨 風格：${data.style.name}`,
    `🪑 家具：${data.project.placedFurniture.length} 件`,
    `📐 實用面積：${data.unitType.saleableArea} 呎`,
  ].join("\n");

  if (navigator.share) {
    try {
      await navigator.share({
        title: `居設計方案 - ${data.estate.name}`,
        text: summary,
      });
      return true;
    } catch {
      return false;
    }
  }

  await navigator.clipboard.writeText(summary);
  return true;
}
