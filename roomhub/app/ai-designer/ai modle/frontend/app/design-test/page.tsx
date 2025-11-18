"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import axios from "axios";
import Input from "@/components/ui/Input";
import Slider from "@/components/ui/Slider";
import MultiSelect from "@/components/ui/MultiSelect";
import Button from "@/components/ui/Button";

type RoomType = "客廳" | "臥室" | "餐廳" | "工作區" | "廚房";
const ROOM_OPTIONS: RoomType[] = ["客廳", "臥室", "餐廳", "工作區", "廚房"];

const STYLE_OPTIONS = ["北歐", "日系無印", "現代簡約", "工業風", "奢華", "Japandi"];
const SPECIAL_OPTIONS = ["收納多", "養貓", "影音娛樂"];

export default function DesignTestPage() {
  const [roomType, setRoomType] = useState<RoomType>("客廳");
  const [styles, setStyles] = useState<string[]>(["現代簡約"]);
  const [sizePing, setSizePing] = useState<number>(20);
  const [budget, setBudget] = useState<number>(50);
  const [primaryColor, setPrimaryColor] = useState<string>("#A0AEC0");
  const [bannedColors, setBannedColors] = useState<string>("紅色, 紫色");
  const [specialReqs, setSpecialReqs] = useState<string[]>(["收納多"]);
  const [imageUrl, setImageUrl] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string>("");

  const API_BASE = process.env.NEXT_PUBLIC_API_BASE || "http://localhost:8000";

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    console.log("[DEBUG] 表單提交被觸發");
    setLoading(true);
    setError("");
    setImageUrl("");

    try {
      const payload = {
        room_type: roomType,
        styles,
        size_ping: sizePing,
        budget_scale: budget,
        primary_color: primaryColor,
        banned_colors: bannedColors,
        special_requirements: specialReqs,
      };
      const res = await axios.post(`${API_BASE}/generate-interior`, payload, {
        headers: { "Content-Type": "application/json" },
      });
      setImageUrl(res.data.image_url);
    } catch (err: any) {
      setError(err?.response?.data?.detail ?? "生成失敗，請稍後再試。");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-4">室內設計生成器（測試）</h1>

      <form onSubmit={onSubmit} className="space-y-6 bg-white p-4 rounded-lg shadow">
        <div>
          <label className="block text-sm font-medium mb-1">房間類型</label>
          <select
            value={roomType}
            onChange={(e) => setRoomType(e.target.value as RoomType)}
            className="w-full rounded-md border border-gray-300 p-2 focus:outline-none focus:ring focus:ring-gray-200"
          >
            {ROOM_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>{opt}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">風格（多選）</label>
          <MultiSelect
            options={STYLE_OPTIONS}
            value={styles}
            onChange={setStyles}
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Input
            label="坪數"
            type="number"
            value={sizePing}
            onChange={(e) => setSizePing(Number(e.target.value))}
            min={1}
            step={1}
          />
          <div>
            <label className="block text-sm font-medium mb-1">預算（0~100）</label>
            <Slider
              value={budget}
              onChange={setBudget}
              min={0}
              max={100}
              step={1}
            />
            <div className="text-sm text-gray-600 mt-1">目前：{budget}</div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Input
            label="主色（Hex 或文字）"
            type="text"
            value={primaryColor}
            onChange={(e) => setPrimaryColor(e.target.value)}
            placeholder="#A0AEC0 或 灰藍色"
          />
          <Input
            label="禁用顏色（逗號分隔）"
            type="text"
            value={bannedColors}
            onChange={(e) => setBannedColors(e.target.value)}
            placeholder="紅色, 紫色"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">特殊需求</label>
          <div className="flex flex-wrap gap-2">
            {SPECIAL_OPTIONS.map((opt) => {
              const active = specialReqs.includes(opt);
              return (
                <button
                  key={opt}
                  type="button"
                  onClick={() =>
                    setSpecialReqs((prev) =>
                      prev.includes(opt) ? prev.filter((v) => v !== opt) : [...prev, opt]
                    )
                  }
                  className={`px-3 py-1 rounded-full border ${active ? "bg-gray-900 text-white border-gray-900" : "bg-white text-gray-900 border-gray-300"} transition`}
                >
                  {opt}
                </button>
              );
            })}
          </div>
        </div>

        <Button type="submit" disabled={loading}>
          {loading ? "生成中..." : "生成設計圖"}
        </Button>
      </form>

      {error && (
        <div className="mt-4 text-red-600">{error}</div>
      )}

      {imageUrl && (
        <motion.div
          className="mt-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          <img
            src={imageUrl}
            alt="生成的室內設計圖"
            className="w-full rounded-lg shadow"
          />
        </motion.div>
      )}
    </div>
  );
}
