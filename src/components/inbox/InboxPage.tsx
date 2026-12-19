
import { useState } from 'react';
import {
  Search,
  Plus,
  MoreHorizontal,
  Paperclip,
  Smile,
  Send,
  Phone,
  Video,
  Info,
  CheckCheck,
  Mail,
  MessageCircle,
} from 'lucide-react';

interface Message {
  id: number;
  text: string;
  time: string;
  sent: boolean;
}

interface Conversation {
  id: number;
  name: string;
  company: string;
  initials: string;
  color: string;
  lastMessage: string;
  time: string;
  unread: number;
  online: boolean;
  messages: Message[];
}

const initialConversations: Conversation[] = [
  {
    id: 1,
    name: 'Olivia Rhye',
    company: 'Acme Corporation',
    initials: 'OR',
    color: 'bg-violet-100 text-violet-700',
    lastMessage: 'That sounds great! Let’s move forward.',
    time: '10:42 AM',
    unread: 2,
    online: true,
    messages: [
      { id: 1, text: 'Hi! I wanted to follow up on our discussion about the CRM proposal.', time: '10:30 AM', sent: false },
      { id: 2, text: 'Of course! We have updated the proposal based on your requirements.', time: '10:34 AM', sent: true },
      { id: 3, text: 'Could you also share the revised pricing details?', time: '10:38 AM', sent: false },
      { id: 4, text: 'Absolutely. I’ll send those over shortly.', time: '10:40 AM', sent: true },
      { id: 5, text: 'That sounds great! Let’s move forward.', time: '10:42 AM', sent: false },
    ],
  },
  {
    id: 2,
    name: 'Phoenix Baker',
    company: 'Bright Ventures',
    initials: 'PB',
    color: 'bg-blue-100 text-blue-700',
    lastMessage: 'Thanks for sharing the documents.',
    time: '9:18 AM',
    unread: 0,
    online: true,
    messages: [
      { id: 1, text: 'I have shared the documents for your review.', time: '9:10 AM', sent: true },
      { id: 2, text: 'Thanks for sharing the documents.', time: '9:18 AM', sent: false },
    ],
  },
  {
    id: 3,
    name: 'Lana Steiner',
    company: 'TechNova',
    initials: 'LS',
    color: 'bg-emerald-100 text-emerald-700',
    lastMessage: 'Can we schedule a quick call?',
    time: 'Yesterday',
    unread: 1,
    online: false,
    messages: [
      { id: 1, text: 'We are interested in exploring your services.', time: 'Yesterday', sent: false },
      { id: 2, text: 'Happy to discuss this further. Would tomorrow work?', time: 'Yesterday', sent: true },
      { id: 3, text: 'Can we schedule a quick call?', time: 'Yesterday', sent: false },
    ],
  },
  {
    id: 4,
    name: 'Demi Wilkinson',
    company: 'Pixel Studio',
    initials: 'DW',
    color: 'bg-orange-100 text-orange-700',
    lastMessage: 'I will get back to you soon.',
    time: 'Yesterday',
    unread: 0,
    online: false,
    messages: [
      { id: 1, text: 'Please let me know when you have an update.', time: 'Yesterday', sent: false },
      { id: 2, text: 'I will get back to you soon.', time: 'Yesterday', sent: true },
    ],
  },
  {
    id: 5,
    name: 'Candice Wu',
    company: 'Northstar Labs',
    initials: 'CW',
    color: 'bg-pink-100 text-pink-700',
    lastMessage: 'Looking forward to the demo!',
    time: 'Mon',
    unread: 0,
    online: true,
    messages: [
      { id: 1, text: 'We would love to see a product demonstration.', time: 'Mon', sent: false },
      { id: 2, text: 'I will arrange a demo for your team.', time: 'Mon', sent: true },
      { id: 3, text: 'Looking forward to the demo!', time: 'Mon', sent: false },
    ],
  },
];

type Filter = 'All' | 'Unread';

export default function InboxPage() {
  const [conversations, setConversations] = useState(initialConversations);
  const [selectedId, setSelectedId] = useState(1);
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState<Filter>('All');
  const [message, setMessage] = useState('');

  const selectedConversation = conversations.find(
    (conversation) => conversation.id === selectedId
  );

  const filteredConversations = conversations.filter((conversation) => {
    const matchesSearch =
      conversation.name.toLowerCase().includes(search.toLowerCase()) ||
      conversation.company.toLowerCase().includes(search.toLowerCase());

    const matchesFilter = filter === 'All' || conversation.unread > 0;

    return matchesSearch && matchesFilter;
  });

  const selectConversation = (id: number) => {
    setSelectedId(id);

    setConversations((previous) =>
      previous.map((conversation) =>
        conversation.id === id
          ? { ...conversation, unread: 0 }
          : conversation
      )
    );
  };

  const sendMessage = () => {
    if (!message.trim() || !selectedConversation) return;

    const newMessage: Message = {
      id: Date.now(),
      text: message.trim(),
      time: new Date().toLocaleTimeString([], {
        hour: '2-digit',
        minute: '2-digit',
      }),
      sent: true,
    };

    setConversations((previous) =>
      previous.map((conversation) =>
        conversation.id === selectedId
          ? {
              ...conversation,
              messages: [...conversation.messages, newMessage],
              lastMessage: newMessage.text,
              time: newMessage.time,
            }
          : conversation
      )
    );

    setMessage('');
  };

  return (
    <div className="flex h-full min-h-[600px] overflow-hidden rounded-2xl border border-slate-200 bg-white">
      {/* Conversation List */}
      <aside className="flex w-[320px] shrink-0 flex-col border-r border-slate-200">
        <div className="border-b border-slate-100 p-5">
          <div className="mb-5 flex items-center justify-between">
            <div>
              <h2 className="text-lg font-semibold text-slate-900">Inbox</h2>
              <p className="mt-1 text-xs text-slate-500">
                Manage your conversations
              </p>
            </div>

            <button className="rounded-lg bg-violet-600 p-2 text-white transition hover:bg-violet-700">
              <Plus size={18} />
            </button>
          </div>

          <div className="relative">
            <Search
              size={16}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
            />
            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search conversations..."
              className="w-full rounded-lg border border-slate-200 bg-slate-50 py-2.5 pl-9 pr-3 text-sm outline-none transition focus:border-violet-400 focus:bg-white"
            />
          </div>

          <div className="mt-4 flex gap-2">
            {(['All', 'Unread'] as Filter[]).map((item) => (
              <button
                key={item}
                onClick={() => setFilter(item)}
                className={`rounded-lg px-3 py-1.5 text-xs font-medium transition ${
                  filter === item
                    ? 'bg-violet-50 text-violet-700'
                    : 'text-slate-500 hover:bg-slate-100'
                }`}
              >
                {item}
              </button>
            ))}
          </div>
        </div>

        <div className="flex-1 overflow-y-auto">
          {filteredConversations.map((conversation) => (
            <button
              key={conversation.id}
              onClick={() => selectConversation(conversation.id)}
              className={`flex w-full items-start gap-3 border-b border-slate-100 px-4 py-4 text-left transition ${
                selectedId === conversation.id
                  ? 'bg-violet-50/70'
                  : 'hover:bg-slate-50'
              }`}
            >
              <div className="relative shrink-0">
                <div
                  className={`flex h-10 w-10 items-center justify-center rounded-full text-xs font-semibold ${conversation.color}`}
                >
                  {conversation.initials}
                </div>
                {conversation.online && (
                  <span className="absolute bottom-0 right-0 h-2.5 w-2.5 rounded-full border-2 border-white bg-emerald-500" />
                )}
              </div>

              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-2">
                  <p className="truncate text-sm font-semibold text-slate-800">
                    {conversation.name}
                  </p>
                  <span className="shrink-0 text-[10px] text-slate-400">
                    {conversation.time}
                  </span>
                </div>

                <p className="mt-0.5 text-xs text-slate-500">
                  {conversation.company}
                </p>

                <div className="mt-2 flex items-center justify-between gap-2">
                  <p className="truncate text-xs text-slate-500">
                    {conversation.lastMessage}
                  </p>
                  {conversation.unread > 0 && (
                    <span className="flex h-5 min-w-5 shrink-0 items-center justify-center rounded-full bg-violet-600 px-1.5 text-[10px] font-semibold text-white">
                      {conversation.unread}
                    </span>
                  )}
                </div>
              </div>
            </button>
          ))}
        </div>
      </aside>

      {/* Chat Area */}
      <main className="flex min-w-0 flex-1 flex-col">
        {selectedConversation ? (
          <>
            <div className="flex items-center justify-between border-b border-slate-200 px-6 py-4">
              <div className="flex items-center gap-3">
                <div
                  className={`flex h-10 w-10 items-center justify-center rounded-full text-xs font-semibold ${selectedConversation.color}`}
                >
                  {selectedConversation.initials}
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-slate-900">
                    {selectedConversation.name}
                  </h3>
                  <p className="mt-0.5 text-xs text-slate-500">
                    {selectedConversation.company}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-1 text-slate-500">
                <button className="rounded-lg p-2 transition hover:bg-slate-100">
                  <Phone size={17} />
                </button>
                <button className="rounded-lg p-2 transition hover:bg-slate-100">
                  <Video size={18} />
                </button>
                <button className="rounded-lg p-2 transition hover:bg-slate-100">
                  <Info size={18} />
                </button>
                <button className="rounded-lg p-2 transition hover:bg-slate-100">
                  <MoreHorizontal size={19} />
                </button>
              </div>
            </div>

            <div className="flex-1 space-y-5 overflow-y-auto bg-slate-50/60 p-6">
              <div className="flex justify-center">
                <span className="rounded-full bg-white px-3 py-1 text-[10px] font-medium text-slate-400 shadow-sm">
                  Today
                </span>
              </div>

              {selectedConversation.messages.map((chat) => (
                <div
                  key={chat.id}
                  className={`flex ${chat.sent ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[75%] ${
                      chat.sent ? 'items-end' : 'items-start'
                    } flex flex-col`}
                  >
                    <div
                      className={`rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                        chat.sent
                          ? 'rounded-br-md bg-violet-600 text-white'
                          : 'rounded-bl-md border border-slate-200 bg-white text-slate-700'
                      }`}
                    >
                      {chat.text}
                    </div>
                    <div className="mt-1 flex items-center gap-1 px-1 text-[10px] text-slate-400">
                      {chat.time}
                      {chat.sent && (
                        <CheckCheck size={13} className="text-violet-500" />
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="border-t border-slate-200 bg-white p-4">
              <div className="flex items-end gap-3 rounded-xl border border-slate-200 bg-slate-50 p-2">
                <button className="rounded-lg p-2 text-slate-400 transition hover:bg-slate-200 hover:text-slate-600">
                  <Paperclip size={18} />
                </button>

                <textarea
                  value={message}
                  onChange={(event) => setMessage(event.target.value)}
                  onKeyDown={(event) => {
                    if (event.key === 'Enter' && !event.shiftKey) {
                      event.preventDefault();
                      sendMessage();
                    }
                  }}
                  placeholder="Write a message..."
                  rows={1}
                  className="max-h-24 min-h-10 flex-1 resize-none bg-transparent px-1 py-2 text-sm text-slate-700 outline-none placeholder:text-slate-400"
                />

                <button className="rounded-lg p-2 text-slate-400 transition hover:bg-slate-200 hover:text-slate-600">
                  <Smile size={18} />
                </button>

                <button
                  onClick={sendMessage}
                  disabled={!message.trim()}
                  className="rounded-lg bg-violet-600 p-2.5 text-white transition hover:bg-violet-700 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <Send size={16} />
                </button>
              </div>
              <p className="mt-2 text-center text-[10px] text-slate-400">
                Press Enter to send · Shift + Enter for a new line
              </p>
            </div>
          </>
        ) : (
          <div className="flex flex-1 flex-col items-center justify-center text-center">
            <MessageCircle size={36} className="mb-3 text-slate-300" />
            <p className="text-sm font-medium text-slate-700">
              No conversation selected
            </p>
            <p className="mt-1 text-xs text-slate-400">
              Choose a conversation to start chatting.
            </p>
          </div>
        )}
      </main>

      {/* Customer Details */}
      <aside className="hidden w-[250px] shrink-0 flex-col border-l border-slate-200 bg-white xl:flex">
        {selectedConversation && (
          <>
            <div className="border-b border-slate-100 p-5 text-center">
              <div
                className={`mx-auto flex h-14 w-14 items-center justify-center rounded-full text-base font-semibold ${selectedConversation.color}`}
              >
                {selectedConversation.initials}
              </div>
              <h3 className="mt-3 text-sm font-semibold text-slate-900">
                {selectedConversation.name}
              </h3>
              <p className="mt-1 text-xs text-slate-500">
                {selectedConversation.company}
              </p>
              <span className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-1 text-[10px] font-medium text-emerald-700">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                Customer
              </span>
            </div>

            <div className="space-y-5 p-5">
              <div>
                <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                  Contact details
                </h4>
                <div className="mt-3 space-y-3 text-xs">
                  <div>
                    <p className="text-slate-400">Email</p>
                    <p className="mt-1 break-all text-slate-700">
                      {selectedConversation.name.toLowerCase().replace(' ', '.')}@example.com
                    </p>
                  </div>
                  <div>
                    <p className="text-slate-400">Company</p>
                    <p className="mt-1 text-slate-700">
                      {selectedConversation.company}
                    </p>
                  </div>
                </div>
              </div>

              <div className="border-t border-slate-100 pt-5">
                <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                  Related deal
                </h4>
                <div className="mt-3 rounded-xl border border-slate-200 p-3">
                  <p className="text-xs font-semibold text-slate-800">
                    CRM Partnership
                  </p>
                  <p className="mt-1 text-[11px] text-slate-500">
                    Potential opportunity
                  </p>
                  <p className="mt-3 text-sm font-semibold text-violet-700">
                    $12,500
                  </p>
                </div>
              </div>

              <div className="border-t border-slate-100 pt-5">
                <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                  Quick actions
                </h4>
                <button className="mt-3 flex w-full items-center gap-2 rounded-lg border border-slate-200 px-3 py-2.5 text-xs font-medium text-slate-600 transition hover:bg-slate-50">
                  <Mail size={15} />
                  View email history
                </button>
              </div>
            </div>
          </>
        )}
      </aside>
    </div>
  );
}
