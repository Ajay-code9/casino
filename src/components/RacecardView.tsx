import React, { useMemo, useState } from 'react';
import { ChevronRight, Clock, Flag } from 'lucide-react';
import { RACECARD_MEETINGS, SPORT_PAGE_META } from '../data/sportPagesData';
import type { BetSlipSelection } from '../utils/platformLogic';
import { SportIcon } from './SportIcon';

interface RacecardViewProps {
  sportId: 'horse' | 'greyhound';
  onBackHome: () => void;
  selectedCellKeys: Set<string>;
  onSelectOddsCell: (selection: BetSlipSelection) => void;
}

export const RacecardView: React.FC<RacecardViewProps> = ({
  sportId,
  onBackHome,
  selectedCellKeys,
  onSelectOddsCell,
}) => {
  const meta = SPORT_PAGE_META[sportId];
  const meetings = useMemo(
    () => RACECARD_MEETINGS.filter((m) => m.sportId === sportId),
    [sportId]
  );

  const [selectedMeetingId, setSelectedMeetingId] = useState<string>(meetings[0]?.id ?? '');
  const activeMeeting = meetings.find((m) => m.id === selectedMeetingId) ?? meetings[0];

  const [selectedRaceId, setSelectedRaceId] = useState<string>(activeMeeting?.races[0]?.id ?? '');
  const activeRace =
    activeMeeting?.races.find((r) => r.id === selectedRaceId) ?? activeMeeting?.races[0];

  const handleSelectMeeting = (meetingId: string) => {
    setSelectedMeetingId(meetingId);
    const next = meetings.find((m) => m.id === meetingId);
    if (next?.races[0]) {
      setSelectedRaceId(next.races[0].id);
    }
  };

  if (!activeMeeting || !activeRace) return null;

  return (
    <div
      data-testid={`sport-center-view-${sportId}`}
      aria-label={`${meta.title} Racecard View`}
      className="space-y-4"
    >
      {/* Header Banner */}
      <section className="rounded-md overflow-hidden border border-[#454545] bg-[#2A2A2A]">
        <div className="bg-gradient-to-r from-[#174D35] via-[#206545] to-[#174D35] px-4 py-3.5 border-b border-[#347C59]">
          <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-[11px] text-[#C7E6D5] mb-2">
            <button
              type="button"
              onClick={onBackHome}
              className="hover:text-white hover:underline cursor-pointer font-semibold"
            >
              Home
            </button>
            <ChevronRight className="w-3 h-3 text-[#7AC498]" aria-hidden="true" />
            <span className="text-white font-bold">{meta.title}</span>
          </nav>

          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <span className="w-10 h-10 rounded-md bg-[#123B29] border border-[#4B9868]/70 flex items-center justify-center shrink-0">
                <SportIcon sportId={sportId} className="w-5 h-5" />
              </span>
              <div className="min-w-0">
                <h1 className="font-heading text-lg sm:text-xl font-black text-white tracking-tight truncate">
                  {meta.title} Racecards
                </h1>
                <p className="text-xs text-[#C7E6D5] mt-0.5 truncate">{meta.tagline}</p>
              </div>
            </div>

            <span className="text-xs font-semibold text-[#D6EFE1]">
              {meetings.length} Sample Meetings
            </span>
          </div>
        </div>

        {/* Venue / Meeting Selector */}
        <div className="px-3 sm:px-4 py-2.5 bg-[#242424] border-b border-[#3C3C3C] flex flex-wrap items-center gap-2">
          {meetings.map((meeting) => {
            const active = meeting.id === activeMeeting.id;
            return (
              <button
                key={meeting.id}
                type="button"
                onClick={() => handleSelectMeeting(meeting.id)}
                className={`px-3 py-1.5 min-h-[38px] rounded text-xs font-bold transition-colors cursor-pointer whitespace-nowrap ${
                  active
                    ? 'bg-[#4B9868] text-white'
                    : 'bg-[#303030] text-[#C7C7C7] border border-[#454545] hover:border-[#55B985] hover:text-white'
                }`}
              >
                {meeting.venue}{' '}
                <span className="opacity-75 font-semibold">({meeting.country})</span>
              </button>
            );
          })}
        </div>

        {/* Race Post-Time Strip */}
        <div className="px-3 sm:px-4 py-2 bg-[#2B2B2B] flex flex-wrap items-center gap-2">
          <span className="text-[11px] font-bold text-[#9E9E9E] flex items-center gap-1 mr-1">
            <Clock className="w-3.5 h-3.5 text-[#55B985]" aria-hidden="true" />
            Post Times:
          </span>
          {activeMeeting.races.map((race) => {
            const active = race.id === activeRace.id;
            return (
              <button
                key={race.id}
                type="button"
                onClick={() => setSelectedRaceId(race.id)}
                className={`px-3 py-1.5 min-h-[36px] rounded text-xs font-mono tabular-nums font-bold transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#174D35] text-[#5FD08B] border border-[#4B9868]'
                    : 'bg-[#222222] text-[#C7C7C7] border border-[#3E3E3E] hover:text-white'
                }`}
              >
                {race.time}
              </button>
            );
          })}
        </div>
      </section>

      {/* Active Racecard Runners Table */}
      <section className="rounded-md overflow-hidden border border-[#454545] bg-[#2C2C2C]">
        <div className="px-3 sm:px-4 py-2.5 bg-[#343434] border-b border-[#454545] flex flex-wrap items-center justify-between gap-2">
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <Flag className="w-3.5 h-3.5 text-[#55B985] shrink-0" aria-hidden="true" />
              <h2 className="font-heading text-sm font-extrabold text-white truncate">
                {activeRace.time} {activeMeeting.venue} — {activeRace.title}
              </h2>
            </div>
            <p className="text-[11px] text-[#B5B5B5] mt-0.5">
              Distance {activeRace.distance} · Going: {activeRace.going} · Status: {activeRace.status} · {activeRace.runners.length} {sportId === 'horse' ? 'Runners' : 'Traps'}
            </p>
          </div>

          <div className="hidden sm:grid grid-cols-2 gap-1.5 w-[164px] text-center shrink-0">
            <span className="text-[11px] font-heading font-extrabold text-[#A9D7F3]">Back</span>
            <span className="text-[11px] font-heading font-extrabold text-[#F2C2D1]">Lay</span>
          </div>
        </div>

        <div className="divide-y divide-[#404040]">
          {activeRace.runners.map((runner, idx) => {
            const backKey = `${activeRace.id}-${runner.id}-back`;
            const layKey = `${activeRace.id}-${runner.id}-lay`;
            const isBackSelected = selectedCellKeys.has(backKey);
            const isLaySelected = selectedCellKeys.has(layKey);
            const matchLabel = `${activeRace.time} ${activeMeeting.venue}`;
            const outcomeLabel = `${sportId === 'horse' ? `#${runner.number}` : `Trap ${runner.number}`} ${runner.name}`;
            const isLightBadge = runner.badgeColor.toLowerCase() === '#f5f5f5';

            return (
              <div
                key={runner.id}
                className={`px-3 sm:px-4 py-2.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 sm:gap-3 transition-colors hover:bg-[#353535] ${
                  idx % 2 === 0 ? 'bg-[#2C2C2C]' : 'bg-[#282828]'
                }`}
              >
                <div className="flex items-center gap-3 min-w-0 flex-1">
                  <span
                    className="w-8 h-8 rounded font-mono text-xs font-black flex items-center justify-center shrink-0 border border-white/15"
                    style={{
                      backgroundColor: runner.badgeColor,
                      color: isLightBadge ? '#111111' : '#FFFFFF',
                    }}
                    aria-label={`${sportId === 'horse' ? 'Cloth' : 'Trap'} ${runner.number}`}
                  >
                    {runner.number}
                  </span>
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-bold text-white truncate">{runner.name}</span>
                      <span className="text-[11px] font-mono tabular-nums text-[#9E9E9E] shrink-0">
                        Form {runner.form}
                      </span>
                    </div>
                    <p className="text-[11px] text-[#A8A8A8] truncate">{runner.subtitle}</p>
                  </div>
                </div>

                {/* Back & Lay Cells */}
                <div className="grid grid-cols-2 gap-1.5 w-full sm:w-[164px] shrink-0">
                  <button
                    type="button"
                    onClick={() =>
                      onSelectOddsCell({
                        key: backKey,
                        matchLabel,
                        outcomeLabel,
                        side: 'Back',
                        price: runner.backPrice,
                        source: `${meta.title} Racecard`,
                      })
                    }
                    aria-pressed={isBackSelected}
                    className={`h-[44px] sm:h-[40px] rounded-[3px] bg-[#A9D7F3] hover:bg-[#8EC9EC] flex flex-col items-center justify-center leading-tight transition-colors cursor-pointer ${
                      isBackSelected ? 'ring-2 ring-[#55B985]' : ''
                    }`}
                  >
                    <span className="text-xs font-extrabold text-[#111827] tabular-nums-strict">
                      {runner.backPrice}
                    </span>
                    <span className="text-[9px] font-semibold text-[#2A3A47] tabular-nums-strict">
                      Back · {runner.backVol}
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      onSelectOddsCell({
                        key: layKey,
                        matchLabel,
                        outcomeLabel,
                        side: 'Lay',
                        price: runner.layPrice,
                        source: `${meta.title} Racecard`,
                      })
                    }
                    aria-pressed={isLaySelected}
                    className={`h-[44px] sm:h-[40px] rounded-[3px] bg-[#F2C2D1] hover:bg-[#E9AABF] flex flex-col items-center justify-center leading-tight transition-colors cursor-pointer ${
                      isLaySelected ? 'ring-2 ring-[#55B985]' : ''
                    }`}
                  >
                    <span className="text-xs font-extrabold text-[#111827] tabular-nums-strict">
                      {runner.layPrice}
                    </span>
                    <span className="text-[9px] font-semibold text-[#472934] tabular-nums-strict">
                      Lay · {runner.layVol}
                    </span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};
